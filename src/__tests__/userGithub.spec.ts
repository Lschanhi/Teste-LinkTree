
import { describe, expect, test} from "vitest";
import { getGithubUser } from "../services/github";


describe("Teste de conexão com github", ()=>{
    test("Teste deve retornar os dados do usuário do Github", async()=>{

        const username = "Lschanhi";
        const userData = await getGithubUser(username);

        expect(userData).toHaveProperty("name");
        expect(userData).toHaveProperty("login");
        expect(userData).toHaveProperty("avatar_url");
        expect(userData).toHaveProperty("followers");q
        expect(userData).toHaveProperty("public_repos");

        expect(userData.login).toBe(username);
    })
})