const {apresentarUsuario, apresentarUsuarioComIdade, apresentarMensagemDespedida, apresentarMensagemRecado} = require('./apresentacao');

test('apresentarUsuario deve retornar a mensagem de boas-vindas com o nome completo', () => {
    const resultado = apresentarUsuario('João', 'Silva');
    
    expect(resultado).toBe('Olá, João Silva! Seja bem-vindo(a)!');
});

test('apresentarUsuarioComIdade deve retornar a mensagem de boas-vindas com o nome completo e idade', () => {
    const resultado = apresentarUsuarioComIdade('Maria', 'Souza', 25);
    expect(resultado).toBe('Olá, Maria Souza, 25 anos! Seja bem-vindo(a)!');
});

test('apresentarMensagemDespedida deve retornar a mensagem de despedida com o nome completo', () => {
    const resultado = apresentarMensagemDespedida('Carlos', 'Pereira');
    expect(resultado).toBe('Até logo, Carlos Pereira!');
});

test('apresentarMensagemRecado deve retornar a mensagem de recado com o nome completo', () => {
    const resultado = apresentarMensagemRecado('Ana', 'Lima');
    expect(resultado).toBe('Olá, Ana Lima! Temos um recado importante para você.');
});

