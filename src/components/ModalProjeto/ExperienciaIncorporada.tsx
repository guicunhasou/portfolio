import { useEffect, useState } from 'react';
import type { IncorporacaoProjeto } from '../../data/experiencias';
import { useIdioma } from '../../idiomas/IdiomaContexto';

type PropriedadesExperiencia = {
  incorporacao: IncorporacaoProjeto;
  nome: string;
  aoFalhar: () => void;
};

const TEMPO_LIMITE = 20000;

function ExperienciaIncorporada({ incorporacao, nome, aoFalhar }: PropriedadesExperiencia) {
  const { traducao } = useIdioma();
  const [carregou, setCarregou] = useState(false);
  const origem = new URL(incorporacao.url).origin;
  const { experiencia } = traducao.projetos;

  useEffect(() => {
    const consulta = new AbortController();
    const tratarFalha = () => {
      if (!consulta.signal.aborted) {
        aoFalhar();
      }
    };

    // O evento load de um iframe também pode ocorrer após uma falha de navegação.
    // As origens selecionadas permitem verificar o status HTTP por CORS sem credenciais.
    void fetch(incorporacao.url, {
      method: 'HEAD',
      credentials: 'omit',
      signal: consulta.signal,
    }).then((resposta) => {
      if (!resposta.ok || new URL(resposta.url).origin !== origem) {
        tratarFalha();
      }
    }).catch(tratarFalha);

    return () => consulta.abort();
  }, [aoFalhar, incorporacao.url, origem]);

  useEffect(() => {
    if (!carregou) {
      const limite = window.setTimeout(aoFalhar, TEMPO_LIMITE);
      return () => window.clearTimeout(limite);
    }
  }, [aoFalhar, carregou]);

  return (
    <div className="palco-experiencia" data-formato={incorporacao.formato}>
      <div className="carregamento-experiencia" role="status">
        {carregou ? '' : experiencia.carregando}
      </div>
      <iframe
        className="iframe-projeto"
        src={incorporacao.url}
        title={experiencia.tituloIframe.replace('{projeto}', nome)}
        sandbox="allow-scripts allow-same-origin"
        allow={`camera 'none'; microphone 'none'; payment 'none'; geolocation ${incorporacao.geolocalizacao ? origem : "'none'"}`}
        referrerPolicy="strict-origin-when-cross-origin"
        data-carregando={!carregou}
        onLoad={() => setCarregou(true)}
        onError={aoFalhar}
      />
    </div>
  );
}

export default ExperienciaIncorporada;
