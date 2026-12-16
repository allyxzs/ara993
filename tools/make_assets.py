#!/usr/bin/env python3
"""Gera assets/logo.svg, assets/print.png e assets/demo.gif com PIL.

Desenha a prancha do vitruviano redesenhado (pergaminho, círculo e quadrado,
próteses de cobre, circuitos verde-azulados) e uma animação curta em que os
nós do corpo acendem e as colunas de argumentos aparecem.
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(RAIZ, "assets")

PERGAMINHO = (243, 230, 200)
FUNDO = (232, 215, 174)
TINTA = (74, 52, 33)
SEPIA = (107, 79, 53)
COBRE = (184, 115, 51)
COBRE_ESCURO = (150, 88, 31)
CIRCUITO = (20, 102, 90)
LACRE = (156, 61, 46)
CLARO = (248, 239, 219)


def fonte(tamanho, negrito=False):
    nome = "DejaVuSerif-Bold.ttf" if negrito else "DejaVuSerif.ttf"
    caminho = f"/usr/share/fonts/truetype/dejavu/{nome}"
    try:
        return ImageFont.truetype(caminho, tamanho)
    except OSError:
        return ImageFont.load_default()


def desenhar_vitruviano(d, cx, cy, escala, no_ativo=None):
    """Figura vitruviana com próteses e circuitos, centrada em (cx, cy)."""
    r = 238 * escala
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(138, 109, 69), width=max(2, int(3 * escala)))
    lado = 376 * escala
    d.rectangle([cx - lado / 2, cy - lado / 2, cx + lado / 2, cy + lado / 2],
                outline=(138, 109, 69), width=max(2, int(3 * escala)))

    def p(x, y):
        return (cx + (x - 280) * escala, cy + (y - 272) * escala)

    def linha(pontos, cor, largura):
        d.line([p(x, y) for x, y in pontos], fill=cor, width=max(2, int(largura * escala)))

    # trilhas de circuito
    for trilha in [[(280, 118), (280, 64), (196, 64)], [(280, 118), (280, 52), (372, 52)],
                   [(296, 226), (420, 226), (420, 168)], [(264, 252), (140, 252), (140, 330)],
                   [(452, 214), (504, 214), (504, 300)]]:
        linha(trilha, CIRCUITO, 2.4)
        x, y = p(*trilha[-1])
        d.ellipse([x - 5 * escala, y - 5 * escala, x + 5 * escala, y + 5 * escala], fill=CIRCUITO)
    # pernas humanas (duas posições) e perna-prótese
    linha([(268, 318), (240, 452)], TINTA, 15)
    linha([(292, 318), (322, 452)], TINTA, 15)
    linha([(266, 316), (176, 428)], TINTA, 15)
    linha([(294, 316), (356, 372)], COBRE, 16)
    linha([(356, 372), (392, 440)], COBRE, 16)
    x, y = p(356, 372)
    d.ellipse([x - 11 * escala, y - 11 * escala, x + 11 * escala, y + 11 * escala],
              fill=PERGAMINHO, outline=COBRE_ESCURO, width=max(2, int(3 * escala)))
    # torso preenchido, mãos e pés
    d.polygon([p(252, 182), p(308, 182), p(300, 326), p(260, 326)],
              fill=(222, 196, 150), outline=TINTA, width=max(2, int(3 * escala)))
    for px, py in [(146, 214), (164, 114)]:
        x, y = p(px, py)
        d.ellipse([x - 10 * escala, y - 10 * escala, x + 10 * escala, y + 10 * escala],
                  fill=PERGAMINHO, outline=TINTA, width=max(2, int(3 * escala)))
    for a, b in [((240, 452), (218, 462)), ((322, 452), (344, 462)), ((176, 428), (152, 432))]:
        linha([a, b], TINTA, 9)
    x, y = p(280, 226)
    d.ellipse([x - 14 * escala, y - 14 * escala, x + 14 * escala, y + 14 * escala],
              outline=CIRCUITO, width=max(2, int(3 * escala)))
    d.ellipse([x - 5 * escala, y - 5 * escala, x + 5 * escala, y + 5 * escala], fill=CIRCUITO)
    # braços humanos e braços-prótese
    linha([(268, 196), (150, 214)], TINTA, 15)
    linha([(268, 188), (168, 118)], TINTA, 15)
    linha([(292, 196), (376, 206), (452, 214)], COBRE, 16)
    linha([(292, 188), (372, 140), (430, 96)], COBRE, 16)
    for px, py in [(376, 206), (372, 140)]:
        x, y = p(px, py)
        d.ellipse([x - 11 * escala, y - 11 * escala, x + 11 * escala, y + 11 * escala],
                  fill=PERGAMINHO, outline=COBRE_ESCURO, width=max(2, int(3 * escala)))
    for dx, dy in [(22, -7), (22, 4), (19, 15)]:
        linha([(452, 214), (452 + dx, 214 + dy)], COBRE_ESCURO, 4)
    # cabeça com circuito
    x, y = p(280, 132)
    rr = 37 * escala
    d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=PERGAMINHO, outline=TINTA,
              width=max(2, int(3 * escala)))
    linha([(258, 140), (278, 140), (278, 126), (300, 126)], CIRCUITO, 2.2)
    for px in (266, 294):
        x, y = p(px, 142)
        d.ellipse([x - 3.5 * escala, y - 3.5 * escala, x + 3.5 * escala, y + 3.5 * escala], fill=TINTA)
    # nós de domínio
    nos = {"mente": (280, 86), "sentidos": (352, 132), "corpo": (196, 300),
           "trabalho": (470, 352), "longevidade": (120, 470), "identidade": (448, 470)}
    for nome, (nx, ny) in nos.items():
        x, y = p(nx, ny)
        f = fonte(max(11, int(14 * escala)))
        meia = d.textlength(nome, font=f) / 2 + 13 * escala
        altura_no = 17 * escala
        ativo = nome == no_ativo
        d.ellipse([x - meia, y - altura_no, x + meia, y + altura_no],
                  fill=CIRCUITO if ativo else PERGAMINHO, outline=CIRCUITO,
                  width=max(2, int(2.4 * escala)))
        d.text((x, y), nome, font=f, fill=CLARO if ativo else CIRCUITO, anchor="mm")


CENARIOS = [
    ("Prótese de memória externa", "mente", 2, 3, 1),
    ("Visão ampliada", "sentidos", 2, 2, 1),
    ("Exoesqueleto de força", "trabalho", 2, 2, 2),
    ("Interface de pensamento", "mente", 1, 2, 2),
    ("Longevidade hipotética", "longevidade", 2, 2, 2),
    ("Avatar corporal remoto", "identidade", 2, 2, 1),
]


def prancha(largura, altura, destaque=0, colunas=3):
    img = Image.new("RGB", (largura, altura), FUNDO)
    d = ImageDraw.Draw(img)
    d.rectangle([18, 18, largura - 18, altura - 18], fill=PERGAMINHO, outline=TINTA, width=3)
    d.rectangle([26, 26, largura - 26, altura - 26], outline=(179, 155, 109), width=1)
    d.text((largura / 2, 58), "ARA 993 · PÓS-HUMANISMO", font=fonte(34), fill=TINTA, anchor="mm")
    d.text((largura / 2, 92), "humanidade ampliada: ética, corpo e mente",
           font=fonte(19), fill=SEPIA, anchor="mm")
    rotulo = "LABORATÓRIO ÉTICO CONCEITUAL — CENÁRIOS FICTÍCIOS, SEM RECOMENDAÇÃO"
    f = fonte(16, negrito=True)
    larg = d.textlength(rotulo, font=f)
    d.rectangle([largura / 2 - larg / 2 - 14, 108, largura / 2 + larg / 2 + 14, 140],
                outline=LACRE, width=2)
    d.text((largura / 2, 124), rotulo, font=f, fill=LACRE, anchor="mm")

    nome, dominio, fav, cri, cau = CENARIOS[destaque % len(CENARIOS)]
    desenhar_vitruviano(d, 330, altura / 2 + 60, 0.92, no_ativo=dominio)

    x0 = 640
    d.text((x0, 190), nome, font=fonte(27), fill=TINTA)
    d.text((x0, 228), f"cenário fictício · domínio: {dominio}", font=fonte(17), fill=SEPIA)
    colunas_info = [("Favoráveis", fav, CIRCUITO), ("Críticos", cri, LACRE), ("Cautelas", cau, COBRE_ESCURO)]
    for i, (titulo, n, cor) in enumerate(colunas_info[:colunas]):
        cx = x0 + i * 180
        d.text((cx, 286), titulo.upper(), font=fonte(16, negrito=True), fill=cor)
        d.line([cx, 312, cx + 150, 312], fill=cor, width=3)
        for j in range(n):
            y = 330 + j * 64
            d.rectangle([cx, y, cx + 150, y + 48], outline=(179, 155, 109), fill=CLARO)
            for k in range(3):
                d.line([cx + 12, y + 13 + k * 12, cx + 138 - (k * 23) % 40, y + 13 + k * 12],
                       fill=(150, 128, 96), width=3)
    d.text((x0, 560), "Quem poderia decidir?", font=fonte(20), fill=TINTA)
    for i, quem in enumerate(["A própria pessoa", "Estado / regulação", "Comunidade"]):
        cx = x0 + i * 190
        d.rounded_rectangle([cx, 592, cx + 178, 626], radius=17, outline=CIRCUITO, width=2)
        d.text((cx + 89, 609), quem, font=fonte(15), fill=CIRCUITO, anchor="mm")
    d.text((x0, 668), "Contagens descritivas da deliberação —", font=fonte(17), fill=SEPIA)
    d.text((x0, 694), "sem veredito e sem recomendação.", font=fonte(17), fill=SEPIA)
    d.text((largura / 2, altura - 44),
           "Prancha I — o vitruviano redesenhado com circuitos e próteses · 127.0.0.1:9930",
           font=fonte(16), fill=SEPIA, anchor="mm")
    return img


def logo_svg():
    return """<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
  <rect width="240" height="240" fill="#f3e6c8"/>
  <circle cx="120" cy="116" r="102" fill="none" stroke="#8a6d45" stroke-width="3"/>
  <rect x="40" y="36" width="160" height="160" fill="none" stroke="#8a6d45" stroke-width="3"/>
  <g stroke="#14665a" stroke-width="2.4" fill="none">
    <path d="M120 52 V26 H84"/><path d="M128 96 H176 V70"/>
  </g>
  <circle cx="84" cy="26" r="4.5" fill="#14665a"/><circle cx="176" cy="70" r="4.5" fill="#14665a"/>
  <g stroke="#4a3421" stroke-width="6" stroke-linecap="round" fill="none">
    <path d="M114 138 L102 192"/><path d="M126 138 L140 192"/><path d="M114 136 L78 182"/>
    <path d="M112 88 L62 96"/><path d="M112 84 L72 52"/>
  </g>
  <g stroke="#b87333" stroke-width="7" stroke-linecap="round" fill="none">
    <path d="M126 136 L154 160 L172 188"/><path d="M128 88 L162 92 L192 96"/>
    <path d="M128 84 L160 62 L184 44"/>
  </g>
  <circle cx="154" cy="160" r="7" fill="#f3e6c8" stroke="#96581f" stroke-width="2.6"/>
  <circle cx="162" cy="92" r="7" fill="#f3e6c8" stroke="#96581f" stroke-width="2.6"/>
  <path d="M112 84 C106 104 106 124 110 140 L130 140 C134 124 134 104 128 84 Z"
        fill="rgba(184,115,51,.18)" stroke="#4a3421" stroke-width="2.6"/>
  <circle cx="120" cy="104" r="7" fill="none" stroke="#14665a" stroke-width="2.2"/>
  <circle cx="120" cy="104" r="2.6" fill="#14665a"/>
  <circle cx="120" cy="62" r="17" fill="#f3e6c8" stroke="#4a3421" stroke-width="2.8"/>
  <path d="M108 66 h10 v-8 h10" fill="none" stroke="#14665a" stroke-width="2"/>
  <circle cx="113" cy="67" r="2" fill="#4a3421"/><circle cx="127" cy="67" r="2" fill="#4a3421"/>
  <text x="120" y="228" text-anchor="middle" font-family="Georgia, serif" font-size="17"
        letter-spacing="3" fill="#4a3421">ARA 993</text>
</svg>
"""


def main():
    os.makedirs(ASSETS, exist_ok=True)
    with open(os.path.join(ASSETS, "logo.svg"), "w", encoding="utf-8") as fh:
        fh.write(logo_svg())
    prancha(1280, 800, destaque=0).save(os.path.join(ASSETS, "print.png"))
    quadros = []
    for i in range(len(CENARIOS)):
        quadro = prancha(1280, 800, destaque=i, colunas=1 + (i % 3))
        quadros.append(quadro.resize((960, 600), Image.LANCZOS))
    quadros[0].save(
        os.path.join(ASSETS, "demo.gif"),
        save_all=True,
        append_images=quadros[1:],
        duration=900,
        loop=0,
    )
    print("assets gerados: logo.svg, print.png, demo.gif")


if __name__ == "__main__":
    main()
