sap.ui.define(["sap/ui/core/mvc/Controller", "sap/m/MessageToast"], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("myui5app.controller.View1", {
    // (opcional) ciclo de vida
    onInit: function () {},

    // === Handlers que você já tinha ===
    onTopNav: function (e) {
      MessageToast.show("Navegar: " + e.getSource().getText());
    },

    onMenuItemPress: function (e) {
      MessageToast.show("Soluções > " + e.getSource().getKey());
    },

    onContactPress: function () {
      MessageToast.show("Abrir contato");
    },

    // === NOVOS handlers dos cards (DENTRO do extend) ===
    onCardHeaderPress: function (oEvent) {
      // o header é a própria source do evento
      var aCD = oEvent.getSource().getCustomData && oEvent.getSource().getCustomData() || [];
      var key = aCD[0] && aCD[0].getValue && aCD[0].getValue();
      MessageToast.show("Abrir: " + (key || "solução"));
      // Ex.: depois trocamos por this.getOwnerComponent().getRouter().navTo(key);
    },

    onCardButtonPress: function (oEvent) {
      // o botão tem <core:CustomData key="key" value="..."/>
      var aCD = oEvent.getSource().getCustomData && oEvent.getSource().getCustomData() || [];
      var key = aCD[0] && aCD[0].getValue && aCD[0].getValue();
      MessageToast.show("Saiba mais: " + (key || "solução"));
    },
    
  });
});

