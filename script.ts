/**
 * Arquivo TypeScript de Teste
 * Objetivo: Testar a colorização de tipos, interfaces, enums,
 * modificadores de acesso (public, private, protected) e decoradores.
 */

// ------------------ Tipos e Interfaces ------------------

// Tipo de união e alias de tipo
type Status = "ativo" | "inativo" | "pendente";

interface UserData {
  id: number;
  username: string;
  email?: string; // Propriedade opcional
  status: Status;
  lastLogin: Date;
}

// Exemplo de Enum
enum UserRole {
  ADMIN = "ADMIN",
  MODERATOR = "MODERATOR",
  BASIC = "BASIC",
}

// ------------------ Classes e Decoradores (Simulação) ------------------

// Decorador de exemplo (para testar a sintaxe)
function logClass(constructor: Function) {
  console.log(`Criando instância da classe: ${constructor.name}`);
}

@logClass
class AuthService {
  // Variável estática
  static readonly MIN_PASSWORD_LENGTH: number = 8;

  private token: string | null;
  protected attempts: number = 0;
  public readonly role: UserRole;

  constructor(initialRole: UserRole) {
    this.token = null;
    this.role = initialRole;
  }

  // Método privado
  private generateToken(length: number): string {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }
    return result;
  }

  public login(username: string, passwordAttempt: string): boolean {
    this.attempts++;
    if (passwordAttempt.length < AuthService.MIN_PASSWORD_LENGTH) {
      console.log("Erro: Senha muito curta.");
      return false;
    }

    // Simulação de autenticação
    if (username === "admin" && passwordAttempt === "supersecret") {
      this.token = this.generateToken(32);
      return true;
    }
    return false;
  }

  // Getter (Acessor)
  public get isAuthenticated(): boolean {
    return this.token !== null;
  }
}

// ------------------ Funções e Tipagem Genérica ------------------

/**
 * Função genérica para clonar um objeto profundamente.
 * @param obj O objeto de entrada.
 * @returns Uma cópia profunda do objeto.
 */
function deepClone<T>(obj: T): T {
  // Retorna a cópia do objeto (simplificado para o exemplo)
  return JSON.parse(JSON.stringify(obj));
}

function processUser(user: UserData): void {
  if (user.status === "ativo" && user.email) {
    console.log(`Processando usuário ${user.username}...`);
  } else {
    console.warn(`Usuário ${user.id} está ${user.status}.`);
  }
}

// ------------------ Execução ------------------

const today = new Date();

const adminUser: UserData = {
  id: 101,
  username: "alice_adm",
  status: "ativo",
  lastLogin: today,
};

const pendingUser: UserData = {
  id: 102,
  username: "bob_user",
  email: "bob@example.com",
  status: "pendente",
  lastLogin: today,
};

processUser(adminUser);
processUser(pendingUser);

const auth = new AuthService(UserRole.ADMIN);
if (auth.login("admin", "supersecret")) {
  console.log("Login bem-sucedido! Autenticado:", auth.isAuthenticated);
} else {
  console.log("Falha no login.");
}

// Exemplo de uso da função genérica
const clonedUser = deepClone(adminUser);
console.log(`Usuário Clonado ID: ${clonedUser.id}`);
