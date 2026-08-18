function criarNome(nome, sobrenome, idade) {
    if (!!idade) {
        return `${nome} ${sobrenome}, ${idade} anos`;
    } else {
        return  `${nome} ${sobrenome}`;
    }
    
}

function mensagemBoasVindas(nomeCompleto) {
    return `Olá, ${nomeCompleto}! Seja bem-vindo(a)!`;
}

function mensagemDespedida(nomeCompleto) {
    return `Até logo, ${nomeCompleto}!`;
}

function mensagemRecado(nomeCompleto) {
  return `Olá, ${nomeCompleto}! Temos um recado importante para você.`;
}

module.exports = {
    criarNome,
    mensagemBoasVindas,
    mensagemDespedida,
    mensagemRecado
};

