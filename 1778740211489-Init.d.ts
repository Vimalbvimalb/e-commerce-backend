import { MigrationInterface, QueryRunner } from "typeorm";
export declare class Init1778740211489 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
