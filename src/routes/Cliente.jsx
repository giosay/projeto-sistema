import {useForm} from "react-hook-form"
import { FcRegisteredTrademark } from "react-icons/fc";

const Cliente = () => {

  //Desestruturando o objeto
  const{register,setValue,setFocus} = useForm();

  //Criando a função da API que vai consumir os dados

  function buscarCEP(e){
    const cep= e.target.value;
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then((res)=>res.json())
    .then((dados)=>{
      setValue("rua",dados.logradouro);
      setValue("bairro",dados.bairro);
      setFocus("numero");
    })
  }

  return (
    <div>
      <form>
        <fieldset>
          <legend>Dados Cliente</legend>
          <div>
            <label>CEP:</label>
            <input type="text"
            {...register("cep")}
            onBlur={buscarCEP}/>
          </div>

          <div>
            <label>Rua:</label>
            <input type="text"
            {...register("rua")}/>
          </div>

          <div>
            <label>Bairro:</label>
            <input type="text"
            {...register("bairro")}/>
          </div>

          <div>
            <label>Número:</label>
            <input type="text"
            {...register("numero")}/>         
          </div>
        </fieldset>
      </form>
    </div>
  );
}

export default Cliente