// RedirectToCadastro.jsx
import { useEffect } from "react";

const RedirectToCadastro = () => {
  useEffect(() => {
    // Redireciona automaticamente
    window.location.href = "/PagExplore/cadastro.html";
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <p>
        Redirecionando para{" "}
        <a href="/PagExplore/cadastro.html">Cadastre-se</a>...
      </p>
    </div>
  );
};

export default RedirectToCadastro;
