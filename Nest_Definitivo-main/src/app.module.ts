import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuario.module';
import { InvertorsModule } from './invertors/invertors.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [UsuariosModule, InvertorsModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
