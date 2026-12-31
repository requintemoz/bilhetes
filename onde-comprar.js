// Onde comprar enquanto a venda online estiver suspensa (Carlos, 31/12/2026, 13h25: só o Clube Náutico, sem nomes de vendedores).
// O aviso aparece sozinho quando eventos.venda_online_ate já passou e desaparece quando a venda online reabre.
window.ONDE_COMPRAR = {
  fechada: function (ate) { return !!ate && new Date(ate) <= new Date(); },
  frase: function () { return "Neste momento, os bilhetes vendem-se só no restaurante Requinte, no Clube Náutico da Beira."; }
};
