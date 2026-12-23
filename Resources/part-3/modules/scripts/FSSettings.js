FSSettings: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "55b33xjUY9AiI9InP0Xgs7b", "FSSettings");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.FSSettings = void 0;
var i = function() {
function t() {
this.mapWidth = 0;
this.bottom = 0;
this.left = -Infinity;
this.right = Infinity;
this.top = Infinity;
this.unitSize = 102.857;
this.hashIndex = 0;
}
t.prototype.getNewHash = function() {
return String(++this.hashIndex);
};
t.prototype.reset = function() {
this.hashIndex = 0;
this.bottom = 0;
this.left = -Infinity;
this.right = Infinity;
this.top = -1;
};
Object.defineProperty(t.prototype, "infinite", {
get: function() {
return -Infinity === this.left || Infinity === this.right;
},
enumerable: !1,
configurable: !0
});
return t;
}();
o.FSSettings = new i();
cc._RF.pop();
}, {} ],