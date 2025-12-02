import usuarioRepository from "../repositories/usuario.repository.js";

async function createUsuarioService(novoUsuario) {
    const usuario = await usuarioRepository.createUsuarioRepository(novoUsuario);
    
    if (!usuario) {
        throw new Error("Erro ao criar novo usuário!");
    }

    return usuario;
}

async function findAllUsuarioService() {
    const usuarios = await usuarioRepository.findAllUsuarioRepository();
    return usuarios;
}

async function findUsuarioByIdService(id) {
    const usuario = await usuarioRepository.findUsuarioByIdRepository(id);

    if (!usuario) {
        throw new Error("Usuário não encontrado!");
    }
    
    return usuario;
}

async function updateUsuarioService(id, novoUsuario) {
    const usuario = await usuarioRepository.findUsuarioByIdRepository(id);

    if (!usuario) {
        throw new Error("Usuário não encontrado!");
    }

    const usuarioAtualizado = await usuarioRepository.updateUsuarioRepository(id, novoUsuario);

    if (!usuarioAtualizado) {
        throw new Error("Erro ao atualizar o usuário!");
    }
    
    return usuarioAtualizado;
}

async function deleteUsuarioService(id) {
    const usuario = await usuarioRepository.findUsuarioByIdRepository(id);

    if (!usuario) {
        throw new Error("Usuário não encontrado!");
    }

    const mensagemRetorno = await usuarioRepository.deleteUsuarioRepository(id);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar usuário!");
    }

    return mensagemRetorno;
}

export default {
    createUsuarioService,
    findAllUsuarioService,
    findUsuarioByIdService,
    updateUsuarioService,
    deleteUsuarioService
}