import { Module } from '@nestjs/common';
import { UsuarioController } from './usuarios.controller';
import { AppService } from 'src/app.service';

  

@Module({
  imports: [UsuariosModule],
  controllers: [UsuarioController],
  providers: [AppService],
})
export class UsuariosModule {}



