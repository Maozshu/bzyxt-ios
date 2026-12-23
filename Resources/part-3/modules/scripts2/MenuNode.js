MenuNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e11cflb6QBFqLWm93xkNrG4", "MenuNode");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MenuNode = void 0;
var i = function() {
function t() {
this.id = 0;
this.text = null;
this.children = [];
this.parent = null;
this.id = 0;
this.text = null;
this.children = [];
this.parent = null;
}
t.prototype.addSubNode = function(t) {
t.parent = this;
this.children.push(t);
};
t.prototype.removeSubNode = function(t) {
var e = this.children.indexOf(t);
e >= 0 && this.children.splice(e, 1);
};
return t;
}();
o.MenuNode = i;
cc._RF.pop();
}, {} ],