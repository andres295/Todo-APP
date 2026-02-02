import { Request, Response, NextFunction } from 'express';
import { CreateOrValidateUser } from '../../../application/use-cases/user/CreateOrValidateUser';
import { FirebaseUserRepository } from '../../database/firebase/repositories/FirebaseUserRepository';

export class UserController {
    private readonly createOrValidateUser: CreateOrValidateUser;

    constructor() {
        const userRepository = new FirebaseUserRepository();
        this.createOrValidateUser = new CreateOrValidateUser(userRepository);
    }

    public createOrValidate = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const { email } = req.body;

            const result = await this.createOrValidateUser.execute(email);

            res.status(result.exists ? 200 : 201).json({
                exists: result.exists,
                user: {
                    id: result.user.id,
                    email: result.user.email,
                    createdAt: result.user.createdAt
                }
            });
        } catch (error) {
            next(error);
        }
    };
}
