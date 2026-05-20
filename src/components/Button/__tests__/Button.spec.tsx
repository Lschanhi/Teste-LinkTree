
import { describe, expect, it } from "vitest";
import {render, screen} from "@testing-library/react"
import { Button } from "../Button";

describe("Testes do compomente Button",()=>{
    it("Deve chanhar a função ao clicar no botão ",()=>{

    })

    it("Não teve ser clicavel quando não estiver desabilitado", ()=>{

    })

    it("Deve renderizar o texte corretamente",()=>{

        render(<Button>Salvar Perfil</Button>);

        const buttonElement = screen.getByRole("button", {name: /salvar perfil/i,

        });

        expect(buttonElement).toBeInTheDocument();
    })
});