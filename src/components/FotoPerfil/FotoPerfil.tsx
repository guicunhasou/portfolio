import fotoPerfil from '../../assets/imagens/perfil.webp';
import fotoPerfil480 from '../../assets/imagens/perfil-480.webp';
import fotoPerfil800 from '../../assets/imagens/perfil-800.webp';
import { useIdioma } from '../../idiomas/IdiomaContexto';

function FotoPerfil() {
  const { traducao } = useIdioma();

  return (
    <figure className="foto-perfil">
      <img
        src={fotoPerfil}
        srcSet={`${fotoPerfil480} 480w, ${fotoPerfil800} 800w, ${fotoPerfil} 1254w`}
        sizes="(min-width: 1025px) 360px, (min-width: 681px) 460px, 345px"
        alt={traducao.perfil.fotoAlt}
        width="1254"
        height="1254"
      />
    </figure>
  );
}

export default FotoPerfil;
