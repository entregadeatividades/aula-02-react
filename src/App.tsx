import { MdEmail } from "react-icons/md";
import { CardComponent } from "./components/CardComponent";
import { FaGithub } from "react-icons/fa";

const App = () => {
  return (
    <div className="container">
      <h3>Harison Cleyton</h3>
      <p>Desenvolvedor Back-end</p>

      <CardComponent
        icon={<MdEmail />}
        title="E-mail para contato"
        value="harisoncleytondev@outlook.com"
      />
      <CardComponent
        icon={<FaGithub />}
        title="Nome do github"
        value="@harisoncleytondev"
      />
    </div>
  );
};

export default App;
