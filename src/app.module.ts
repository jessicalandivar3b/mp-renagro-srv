// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BoletaModule } from './boletas/modules/boleta.module';
import { CampoModule } from './campos/module/campo.module';
import { DashboardModule } from './dashboard/modules/dashboard.module';

@Module({
  imports: [
    ConfigModule.forRoot(),

    // Conexión por defecto (para el esquema 'boleta' y Campo)
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      schema: process.env.DB_SCHEMA_BOLETA,
      autoLoadEntities: true,
      synchronize: false,
      ssl: {
        rejectUnauthorized: false,
      },
    }),

    // Conexión nombrada 'dashboardConnection'
    TypeOrmModule.forRoot({
      name: 'dashboardConnection',
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      schema: process.env.DB_SCHEMA_DASHBOARD,
      autoLoadEntities: true,
      entities: [__dirname + '/dashboard/**/*.entity{.ts,.js}'],
      synchronize: false,
      ssl: {
        rejectUnauthorized: false,
      },
    }),


    BoletaModule,
    DashboardModule,
    CampoModule,
  ],
})
export class AppModule { }