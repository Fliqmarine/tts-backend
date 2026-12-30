import { IsBoolean, IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name!: string;

    @IsEmail()
    email!: string;

    @IsString()
    @MinLength(6)
    password!: string;

    @IsString()
    phone?: string;

    @IsString()
    role?: string;

    @IsString()
    initial?: string;

    @IsString()
    backup_pic?: number;

    @IsString()
    client_id?: number;

    @IsString()
    hub_id?: number;

    @IsBoolean()
    active?: boolean;

    // @IsString()
    // remember_token?: string;
}