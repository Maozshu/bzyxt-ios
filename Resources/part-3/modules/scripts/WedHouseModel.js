WedHouseModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "54d919gqjtNSbY55wQbiGJP", "WedHouseModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WedHouseModel = void 0;
var i = function() {
function t() {
this.wifeNpc = null;
this.showNpc = null;
this.childNpc = null;
this.childData = {};
this.mapNpcObj = {};
}
t.prototype.init = function() {
this.wifeNpc = null;
this.showNpc = null;
this.childNpc = null;
this.childData = {};
this.mapNpcObj = {};
};
t.prototype.setWifeNpc = function(t) {
this.wifeNpc = t;
};
t.prototype.setOtherNpc = function(t) {
this.showNpc = t;
};
t.prototype.setAdventObj = function(t) {
this.mapNpcObj[t.name] = t;
};
t.prototype.setChildObjData = function(t) {
this.childData = t;
};
t.prototype.setChildNpc = function(t) {
this.childNpc = t;
};
return t;
}();
o.WedHouseModel = new i();
cc._RF.pop();
}, {} ],