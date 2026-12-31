// Onde comprar enquanto a venda online estiver suspensa (Carlos, 31/12/2026, 13h22; cartaz "Revendedores autorizados").
// O aviso aparece sozinho quando eventos.venda_online_ate já passou e desaparece quando a venda online reabre.
window.ONDE_COMPRAR = {
  local: "restaurante Requinte, no Clube Náutico da Beira",
  // eventos com vendedores autorizados; nos outros vende-se só no restaurante
  comVendedores: ["clube-n-utico---praia-rampa-pesca"],
  vendedores: [
    ["Edson Gonçalves", "85 049 7677", "Macurungo"],
    ["Casimiro Abreu", "84 424 2204", "Alto da Manga"],
    ["Tracy Chichichi", "87 689 0735", "Inhamizua"],
    ["Shakila Manhice", "87 780 3304", "Recta do Café Nicola, 5.ª Rua"],
    ["Marta Sebastião Unhay", "87 097 9903", "Esturro"],
    ["Fátima dos Santos", "87 096 7979", "Descida de Nhangau"],
    ["Melany Sithole", "86 514 2187", "Alto da Manga"]
  ],
  fechada: function (ate) { return !!ate && new Date(ate) <= new Date(); },
  tem: function (slug) { return this.comVendedores.indexOf(slug) >= 0; },
  frase: function (slug) {
    return "Neste momento, os bilhetes vendem-se só no " + this.local + (this.tem(slug) ? ", ou com os vendedores autorizados." : ".");
  },
  lista: function () {
    return "<ul class=\"vendedores\">" + this.vendedores.map(function (v) {
      return "<li><b>" + v[0] + "</b><span>" + v[2] + "</span><a href=\"tel:+258" + v[1].replace(/\D/g, "") + "\">" + v[1] + "</a></li>";
    }).join("") + "</ul>";
  }
};
