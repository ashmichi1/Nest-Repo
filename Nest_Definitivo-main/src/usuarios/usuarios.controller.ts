import { Controller,
   Get,
   Patch,
   Post,
   Delete,
   Param} from '@nestjs/common';
import path from 'path';


@Controller("usuarios")
export class UsuarioController {
 
//endpint:
//destino de la request
//se escribe como una función 
//en una clase controlador

  @Get()
  consultarUsuario(): string {
    return "aqui se podran consultar todos los usuarios";
  }
  @Get(":id")
  consultarUsuarioporId(@Param("id") id: string){
    return `aqui se podran consultar usuarios con id:${id} `;
  }

  @Post()
  crearUsuario(@Param("") usuario: any): string {
    return `aqui se podran crear usuarios con datos:${JSON.stringify(usuario)}`;
  }

  @Patch(":id")
  actualizarUsuario(@Param("id") id: string): string {
    return `aqui se actualizara usuarios cuyo id es:${id} `;
  }

  @Patch()
  actualizarUsuarios():string{
    return "aqui se actualizara todos los usuarios";
  }

  @Delete(":id")
  eliminarUsuarioPorId(@Param("id") id: string): string {
    return `aqui se eliminara usuarios cuyo id es:${id} `;
  }

  @Delete()
  eliminarUsuario(): string {
    return `aqui se podran eliminar usuarios con datos`;
  }
}
