class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // 1) Quebra as strings em arrays
    const brinquedos1 = brinquedosPessoa1.split(',');
    const brinquedos2 = brinquedosPessoa2.split(',');
    const animaisOrdem = ordemAnimais.split(',');

    // 2) Base de dados fixa
    const animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    // 3) Valida duplicação e existência de animais
    const setAnimais = new Set(animaisOrdem);
    if (setAnimais.size !== animaisOrdem.length) {
      return { erro: 'Animal inválido' };
    }
    for (const nome of animaisOrdem) {
      if (!animais[nome]) {
        return { erro: 'Animal inválido' };
      }
    }

    // 4) Valida duplicação de brinquedos em CADA pessoa
    if (new Set(brinquedos1).size !== brinquedos1.length) {
      return { erro: 'Brinquedo inválido' };
    }
    if (new Set(brinquedos2).size !== brinquedos2.length) {
      return { erro: 'Brinquedo inválido' };
    }

    // 5) Função que checa se os brinquedos estão na ordem desejada
    function temBrinquedosNaOrdem(listaPessoa, listaAnimal) {
      let idx = 0;
      for (const b of listaPessoa) {
        if (b === listaAnimal[idx]) {
          idx++;
          if (idx === listaAnimal.length) break;
        }
      }
      return idx === listaAnimal.length;
    }

    // 6) Lógica de adoção
    const resultado = [];
    let adotados1 = 0;
    let adotados2 = 0;

    for (const nome of animaisOrdem) {
      const animal = animais[nome];

      // Regra especial do Loco
      if (nome === 'Loco') {
        const jaAdotou = resultado.filter(r => r.includes('pessoa')).length;
        const serve1 = brinquedos1.some(b => animal.brinquedos.includes(b));
        const serve2 = brinquedos2.some(b => animal.brinquedos.includes(b));

        if (jaAdotou === 0) {
          resultado.push(`${nome} - abrigo`);
        } else if (serve1 && adotados1 < 3) {
          resultado.push(`${nome} - pessoa 1`);
          adotados1++;
        } else if (serve2 && adotados2 < 3) {
          resultado.push(`${nome} - pessoa 2`);
          adotados2++;
        } else {
          resultado.push(`${nome} - abrigo`);
        }

        continue;
      }

      // Para cães e gatos (intercalação permitida)
      const serve1 = temBrinquedosNaOrdem(brinquedos1, animal.brinquedos);
      const serve2 = temBrinquedosNaOrdem(brinquedos2, animal.brinquedos);

      if (animal.tipo === 'gato' && serve1 && serve2) {
        // Gatos não dividem, vão para o abrigo
        resultado.push(`${nome} - abrigo`);
      } else if (serve1 && adotados1 < 3) {
        resultado.push(`${nome} - pessoa 1`);
        adotados1++;
      } else if (serve2 && adotados2 < 3) {
        resultado.push(`${nome} - pessoa 2`);
        adotados2++;
      } else {
        resultado.push(`${nome} - abrigo`);
      }
    }

    // 7) Ordena o resultado por nome de animal (antes do " - ")
    resultado.sort((a, b) => {
      const na = a.split(' - ')[0];
      const nb = b.split(' - ')[0];
      return na.localeCompare(nb);
    });

    // 8) Retorna a lista final
    return { lista: resultado };
  }
}

export { AbrigoAnimais as AbrigoAnimais };