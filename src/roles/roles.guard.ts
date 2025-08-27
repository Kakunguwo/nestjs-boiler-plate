import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from './roles.enum';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {


        const roles = this.reflector.get<Role[]>('roles', context.getHandler());
        if (!roles) {
            return true;
        }

        const request = context.switchToHttp().getRequest();
        const user = request.user;

        // Check if user has at least one of the allowed roles
        const hasRole = roles ? roles.some(role => user.role.includes(role)) : true;


        // If there are permissions to check
        if (roles && !roles.some(role => user.role.includes(role))) {
            throw new ForbiddenException('Sorry, you don’t have the right role to access this resource.');
        }

        return hasRole;
    }
}
