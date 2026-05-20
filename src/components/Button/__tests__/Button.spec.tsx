
import { beforeEach, describe, expect, it, vi } from "vitest";
import {render, screen} from "@testing-library/react"
import { Button } from "../Button";
import { userEvent } from "@testing-library/user-event";

describe("Testes do compomente Button",()=>{

    let user, handleClick, renderResult;
    beforeEach(()=>{
        user = userEvent.setup();
        handleClick = vi.fn();
        renderResult = render(<Button onClick={handleClick}>Clique Aqui</Button>)
    })

    it("Deve chanhar a função ao clicar no botão ", async()=>{

        const buttonElement = screen.getByRole("Button",{name: /Clique Aqui/i,});

        await user.click(buttonElement);
        expect(handleClick).toHaveBeenCalled();
    });

    it("Não teve ser clicavel quando não estiver desabilitado", async()=>{


        renderResult.rerender(<Button onClick={handleClick} disabled>Clique Aqui</Button>);

        const buttonElement = screen.getByRole("Button",{name: /clique aqui/i,});

        await user.click(buttonElement);

        expect(handleClick).not.toHaveBeenCalled();

    })

    it("Deve renderizar o texte corretamente",()=>{

        

        const buttonElement = screen.getByRole("button", {name: /Clique Aqui/i,

        });

        expect(buttonElement).toBeInTheDocument();
    })
});