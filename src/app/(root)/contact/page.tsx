import React from "react";
import Header from "./_components/header";
import ContactForm from "./_components/form";
import WhatsAppPromo from "../_components/whatsapp-channel";
import Breadcrumbs from "../_components/breadcrumbs";

export default function AboutPage() {
  return (
    <>
    <Header/>
    <Breadcrumbs/>
    <WhatsAppPromo/>
    <ContactForm/>
    </>
  );
}
