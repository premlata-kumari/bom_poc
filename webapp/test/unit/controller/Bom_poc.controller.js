/*global QUnit*/

sap.ui.define([
	"poc1/controller/Bom_poc.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Bom_poc Controller");

	QUnit.test("I should test the Bom_poc controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
