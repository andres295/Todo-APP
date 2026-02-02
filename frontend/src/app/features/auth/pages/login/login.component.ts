import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../../core/services/auth.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog.component';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatDialogModule,
        MatSnackBarModule
    ],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent {
    private fb = inject(FormBuilder);
    private authService = inject(AuthService);
    private router = inject(Router);
    private dialog = inject(MatDialog);
    private snackBar = inject(MatSnackBar);

    loginForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]]
    });

    loading = false;

    onSubmit() {
        if (this.loginForm.valid) {
            const email = this.loginForm.value.email!;
            this.loading = true;

            this.authService.login(email).subscribe({
                next: (response) => {
                    this.loading = false;
                    if (response.exists) {
                        this.router.navigate(['/dashboard']);
                    } else {
                        this.confirmCreation(email);
                    }
                },
                error: (err) => {
                    this.loading = false;
                    this.snackBar.open('Error al iniciar sesión. Intenta de nuevo.', 'Cerrar', { duration: 3000 });
                }
            });
        }
    }

    confirmCreation(email: string) {
        const dialogRef = this.dialog.open(ConfirmDialogComponent, {
            width: '400px',
            data: {
                title: 'Usuario no encontrado',
                message: `El usuario con el correo ${email} no existe. ¿Deseas crearlo?`,
                confirmText: 'Aceptar',
                cancelText: 'Cancelar'
            }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.router.navigate(['/dashboard']);
            } else {
                this.authService.logout();
            }
        });
    }
}
