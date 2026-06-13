"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Init1778740211489 = void 0;
class Init1778740211489 {
    constructor() {
        this.name = 'Init1778740211489';
    }
    async up(queryRunner) {
        await queryRunner.query(`CREATE TYPE "public"."admins_role_enum" AS ENUM('SUPER_ADMIN', 'ADMIN', 'VENDOR', 'CUSTOMER')`);
        await queryRunner.query(`CREATE TYPE "public"."admins_status_enum" AS ENUM('ACTIVE', 'INACTIVE', 'PENDING', 'BLOCKED')`);
        await queryRunner.query(`CREATE TABLE "admins" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "fullName" character varying NOT NULL, "email" character varying NOT NULL, "password" character varying NOT NULL, "role" "public"."admins_role_enum" NOT NULL DEFAULT 'ADMIN', "status" "public"."admins_status_enum" NOT NULL DEFAULT 'ACTIVE', CONSTRAINT "UQ_051db7d37d478a69a7432df1479" UNIQUE ("email"), CONSTRAINT "PK_e3b38270c97a854c48d2e80874e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."vendors_role_enum" AS ENUM('SUPER_ADMIN', 'ADMIN', 'VENDOR', 'CUSTOMER')`);
        await queryRunner.query(`CREATE TYPE "public"."vendors_status_enum" AS ENUM('ACTIVE', 'INACTIVE', 'PENDING', 'BLOCKED')`);
        await queryRunner.query(`CREATE TABLE "vendors" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "businessName" character varying NOT NULL, "ownerName" character varying NOT NULL, "email" character varying NOT NULL, "password" character varying NOT NULL, "phone" character varying NOT NULL, "isApproved" boolean NOT NULL DEFAULT false, "role" "public"."vendors_role_enum" NOT NULL DEFAULT 'VENDOR', "status" "public"."vendors_status_enum" NOT NULL DEFAULT 'PENDING', CONSTRAINT "UQ_3fe1343dbf2a7d9b7be1c27725a" UNIQUE ("email"), CONSTRAINT "PK_9c956c9797edfae5c6ddacc4e6e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."users_role_enum" AS ENUM('SUPER_ADMIN', 'ADMIN', 'VENDOR', 'CUSTOMER')`);
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "fullName" character varying NOT NULL, "email" character varying NOT NULL, "password" character varying NOT NULL, "role" "public"."users_role_enum" NOT NULL DEFAULT 'CUSTOMER', CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
        await queryRunner.query(`DROP TABLE "vendors"`);
        await queryRunner.query(`DROP TYPE "public"."vendors_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."vendors_role_enum"`);
        await queryRunner.query(`DROP TABLE "admins"`);
        await queryRunner.query(`DROP TYPE "public"."admins_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."admins_role_enum"`);
    }
}
exports.Init1778740211489 = Init1778740211489;
//# sourceMappingURL=1778740211489-Init.js.map