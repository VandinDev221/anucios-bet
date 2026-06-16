import React from "react";
import { Link } from "react-router-dom";
import { Lock, ArrowLeft } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import { Button } from "@/components/ui/button";

export default function ResetPassword() {
  return (
    <AuthLayout
      icon={Lock}
      title="Redefinição indisponível"
      subtitle="No modo local, altere a senha diretamente no .env"
      footer={
        <Link to="/login" className="text-primary font-medium hover:underline">
          <ArrowLeft className="w-3 h-3 inline mr-1" />
          Voltar ao login
        </Link>
      }
    >
      <p className="text-sm text-muted-foreground text-center mb-6">
        Edite <code>VITE_ADMIN_PASSWORD</code> no arquivo <code>.env</code> e reinicie o projeto.
      </p>
      <Button asChild variant="outline" className="w-full h-12 font-medium">
        <Link to="/login">Voltar ao login</Link>
      </Button>
    </AuthLayout>
  );
}
