import React from "react";
import { Link } from "react-router-dom";
import { UserPlus } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import { Button } from "@/components/ui/button";

export default function Register() {
  return (
    <AuthLayout
      icon={UserPlus}
      title="Registro indisponível"
      subtitle="Este projeto roda localmente sem cadastro externo"
      footer={
        <>
          Já tem acesso?{" "}
          <Link to="/login" className="text-primary font-medium hover:underline">
            Entrar
          </Link>
        </>
      }
    >
      <p className="text-sm text-muted-foreground text-center mb-6">
        Use as credenciais definidas no arquivo <code>.env</code> para acessar o painel.
      </p>
      <Button asChild className="w-full h-12 font-medium">
        <Link to="/login">Ir para o login</Link>
      </Button>
    </AuthLayout>
  );
}
