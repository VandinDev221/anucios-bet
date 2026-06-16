import React from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import { Button } from "@/components/ui/button";

export default function ForgotPassword() {
  return (
    <AuthLayout
      icon={Mail}
      title="Recuperação indisponível"
      subtitle="No modo local, a senha é definida no arquivo .env"
      footer={
        <Link to="/login" className="text-primary font-medium hover:underline">
          <ArrowLeft className="w-3 h-3 inline mr-1" />
          Voltar ao login
        </Link>
      }
    >
      <p className="text-sm text-muted-foreground text-center mb-6">
        Altere <code>VITE_ADMIN_PASSWORD</code> no <code>.env</code> e reinicie o servidor de desenvolvimento.
      </p>
      <Button asChild variant="outline" className="w-full h-12 font-medium">
        <Link to="/login">Voltar ao login</Link>
      </Button>
    </AuthLayout>
  );
}
