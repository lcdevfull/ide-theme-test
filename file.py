"""
Arquivo Python de Teste
Objetivo: Testar a colorização de importações, definições de função,
docstrings, strings, números e palavras-chave de controle (if, for, return).
"""

# Importações de módulos padrão e externos
import math
from typing import List, Dict, Union, Optional
import os
import sys

# Definição de constantes e variáveis globais
PI = math.pi
DEFAULT_RADIUS = 10.5
MAX_ITERATIONS = 500

class GeometricShape:
    """Uma classe base abstrata para formas geométricas."""

    def __init__(self, name: str):
        self.name = name

    def calculate_area(self) -> float:
        """Método placeholder para cálculo de área."""
        raise NotImplementedError("Subclasses devem implementar este método.")

    @staticmethod
    def get_info() -> str:
        """Retorna informações estáticas sobre a geometria."""
        return "Geometria lida com o estudo de formas e espaços."

class Circle(GeometricShape):
    """Representa um círculo com um raio."""

    def __init__(self, radius: Union[int, float]):
        # Chamando o construtor da classe base
        super().__init__("Círculo")
        if radius <= 0:
            raise ValueError("O raio deve ser positivo.")
        self.__radius = radius # Variável privada (convenção)

    @property
    def radius(self) -> Union[int, float]:
        """Getter para o raio."""
        return self.__radius

    @radius.setter
    def radius(self, new_radius: Union[int, float]):
        """Setter para o raio, com validação."""
        if new_radius > 0:
            self.__radius = new_radius
        else:
            print("Erro: Raio inválido, mantendo o valor anterior.")

    def calculate_area(self) -> float:
        """Calcula a área do círculo usando a fórmula A = π * r^2."""
        area = PI * self.__radius ** 2
        return area

    def __str__(self) -> str:
        return f"Forma: {self.name}, Raio: {self.__radius:.2f}, Área: {self.calculate_area():.2f}"

def process_shapes(shapes: List[GeometricShape]) -> Dict[str, float]:
    """
    Processa uma lista de formas e retorna um dicionário de nomes
    e áreas calculadas.
    """
    results = {}
    total_area = 0.0

    for i, shape in enumerate(shapes):
        try:
            area = shape.calculate_area()
            results[shape.name + f"_{i}"] = area
            total_area += area
        except NotImplementedError:
            print(f"Aviso: Não foi possível calcular a área de {shape.name}.")
        except ValueError as e:
            print(f"Erro de valor para {shape.name}: {e}")
        finally:
            # Cláusula finally para testar a cor
            pass

    print(f"\nTotal de Formas processadas: {len(shapes)}")
    return results

# Função principal de execução
def main():
    if len(sys.argv) > 1 and sys.argv[1] == '--test-mode':
        print("Modo de Teste Ativo.")

    # Criação de instâncias da classe
    circle1 = Circle(radius=5)
    circle2 = Circle(radius=DEFAULT_RADIUS)

    shapes_list = [circle1, circle2]

    # Chamada de função
    areas_map = process_shapes(shapes_list)

    # Condicional e string interpolada (f-string)
    if areas_map:
        print("\n--- Resultados ---")
        for key, value in areas_map.items():
            print(f"A área de {key} é: {value:.4f}")
    else:
        print("Nenhuma área calculada.")

    # Chamada de método estático
    print("\nInformação:", GeometricShape.get_info())

    # Demonstração de método de classe com setter
    print(f"\nRaio Original de circle1: {circle1.radius}")
    circle1.radius = 7.7
    print(f"Novo Raio de circle1: {circle1.radius}")
    print(circle1)

if __name__ == "__main__":
    main()