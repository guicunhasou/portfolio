import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useAcessibilidade } from './acessibilidade/AcessibilidadeContexto';
import { useMovimentoMobile } from './movimento/useMovimentoMobile';
import './movimento/movimentoMobile.css';
import ControlesExperiencia from './components/ControlesExperiencia/ControlesExperiencia';
import FundoLava from './components/FundoLava/FundoLava';
import PainelPerfil from './components/PainelPerfil/PainelPerfil';
import Rodape from './components/Rodape/Rodape';
import SecaoProjetos from './components/SecaoProjetos/SecaoProjetos';

function App() {
  const [destinoControles, setDestinoControles] =
    useState<HTMLElement | null>(null);

  const { movimentoReduzido, preferencias } = useAcessibilidade();
  const { controle, retrato, mobile, ativo, atualizarRetrato } = useMovimentoMobile(!movimentoReduzido && !preferencias.pausarAnimacoes);

  return (
    <>
      <FundoLava />
      <div className="faixa-controles">
        {destinoControles
          ? createPortal(<ControlesExperiencia inclinacao={controle} />, destinoControles)
          : <ControlesExperiencia inclinacao={controle} />}
      </div>

      <main className="conteudo-principal">
        <PainelPerfil retratoMobile={{
          preparar: retrato, toque: mobile, ativo, inclinacao: controle, atualizar: atualizarRetrato,
        }} />

        <SecaoProjetos aoDefinirDestinoControles={setDestinoControles} />
      </main>
      <Rodape />
    </>
  );
}

export default App;
