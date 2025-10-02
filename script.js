const btn = document.getElementById('btn_verificar')


btn.addEventListener('click', () => {

    const cpf_input = document.getElementById('input_cpf').value
    const cpf_formatado = String(cpf_input).replaceAll('.', '').replace('-', '')
    let numEstado = Number(cpf_formatado[8])

    descobrirEstadoDeEmissao(numEstado);
    verificarDecimoNumero(cpf_formatado);
    verificarDecimoPrimeiroNumero(cpf_formatado);
})

function descobrirEstadoDeEmissao(numEstado) {
    switch (numEstado) {
        case 0:
            console.log('seu cpf foi emitido no Rio Grande do Sul')
            break;
        case 1:
            console.log('seu cpf foi emitido em: Mato Grosso, Tocantins, Goiânia ou Mato Grosso do Sul')
            break;
        case 2:
            console.log('seu cpf foi emitido em: Acre, Amazonas, Roraima, Amapá, Pará ou Rondônia')
            break;
        case 3:
            console.log('seu cpf foi emitido em: Maranhão, Piauí ou Ceará')
            break;
        case 4:
            console.log('seu cpf foi emitido em: Rio Grande do Norte, Paraíba, Pernambuco ou Alagoas')
            break;
        case 5:
            console.log('seu cpf foi emitido em: Bahia ou Sergipe')
            break;
        case 6:
            console.log('seu cpf foi emitido em Minas Gerais')
            break;
        case 7:
            console.log('seu cpf foi emitido em: Espírito Santo ou Rio de Janeiro')
            break;
        case 8:
            console.log('seu cpf foi emitido em São Paulo')
            break;
        case 9:
            console.log('seu cpf foi emitido no Paraná ou Santa Catarina')
            break;
    }
}

function verificarDecimoNumero(cpf) {

    cpf = String(cpf)

    cpf = cpf.split('').map(Number)

    digitos = cpf.slice(0, 9)

    let primeiraEtapa = digitos.map((digito, i) => {

        let multiplicadores = [10, 9, 8, 7, 6, 5, 4, 3, 2]

        digito_multiplicado = digito * multiplicadores[i]

        return digito_multiplicado
    })

    let segundaEtapa = primeiraEtapa.reduce((total, digito) => {
        return total + digito;
    })

    let divisao = segundaEtapa / 11

    let d10 = divisao == 1 || 0 ? 0 : 11 - (segundaEtapa % 11)

    if (d10 == cpf[9]) {
        console.log('seu cpf é legitimo')
    } else {
        console.log('seu cpf é não legitimo')
    }

}

function verificarDecimoPrimeiroNumero(cpf) {

    cpf = String(cpf)

    cpf = cpf.split('').map(Number)

    digitos = cpf.slice(1, 10)
    console.log(digitos)

    let primeiraEtapa = digitos.map((digito, i) => {

        let multiplicadores = [10, 9, 8, 7, 6, 5, 4, 3, 2]

        digito_multiplicado = digito * multiplicadores[i]

        return digito_multiplicado
    })

    let segundaEtapa = primeiraEtapa.reduce((total, digito) => {
        return total + digito;
    })

    let divisao = segundaEtapa / 11

    let d10 = 11 - (segundaEtapa % 11)

    if (d10 == cpf[9]) {
        console.log('seu cpf é legitimo')
    } else {
        console.log('seu cpf é não legitimo')
    }

}
