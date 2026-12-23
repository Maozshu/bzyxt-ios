SoundMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "644fad8lhpFoIZJuASa/SAB", "SoundMgr");
var i = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SoundMgr = void 0;
var n = t("./GameSettings"), r = t("./DebugMgr"), a = function() {
function t() {
this.loading = !1;
this._cache = [];
this.curMusicUrl = "";
this.lastMusicUrl = "";
this.loadedEffects = {};
this.loadedEffectIds = {};
this.aSrcs = {};
}
t.prototype.playMusic = function(t, e, o, i, n, r) {
void 0 === e && (e = !1);
void 0 === o && (o = !0);
void 0 === i && (i = !0);
void 0 === n && (n = !0);
void 0 === r && (r = null);
this._cache.push([ t, e, o, i, n, r ]);
this.play();
};
t.prototype.nextPlay = function() {
this.play();
};
t.prototype.play = function() {
var t = this;
if (!this.loading && 0 != this._cache.length) {
var e = this._cache.shift(), o = i(e, 5), r = o[0], a = o[1], s = o[2], l = o[3], c = o[4], p = e[5];
if (r !== this.curMusicUrl) {
l && this.unloadAllEffects();
cc.audioEngine.stopMusic();
} else if (cc.audioEngine.isMusicPlaying()) {
this.nextPlay();
return;
}
p || (p = cc.assetManager.getBundle("sfx"));
this.loading = !0;
new Promise(function(t, e) {
p.load(r, cc.AudioClip, function(o, i) {
o ? e(o) : t(i);
});
}).then(function(e) {
c && (t.curMusicUrl = r);
t.lastMusicUrl = r;
cc.audioEngine.playMusic(e, s);
cc.audioEngine.setMusicVolume(n.default.musicVolume);
if (!n.default.isMusicOn && !a) var o = setTimeout(function() {
clearTimeout(o);
cc.audioEngine.pauseMusic();
}, 10);
t.loading = !1;
t.nextPlay();
}).catch(function(e) {
t.loading = !1;
t.nextPlay();
cc.error(e);
});
}
};
t.prototype.playBgMusic = function(t, e, o, i) {
void 0 === e && (e = !0);
void 0 === o && (o = !0);
void 0 === i && (i = !0);
this.playMusic(t, !1, e, o, i);
};
t.prototype.stopMusic = function() {
cc.audioEngine.stopMusic();
};
t.prototype.pauseMusic = function() {
cc.audioEngine.pauseMusic();
cc.audioEngine.pauseAllEffects();
cc.audioEngine.setMusicVolume(0);
cc.audioEngine.setEffectsVolume(0);
this.eachASCall(function(t) {
t.pause();
});
};
t.prototype.resumeMusic = function() {
if (n.default.isMusicOn) {
cc.audioEngine.resumeMusic();
cc.audioEngine.setMusicVolume(n.default.musicVolume);
this.eachASCall(function(t) {
t.resume();
});
}
n.default.isEffectOn && cc.audioEngine.setEffectsVolume(n.default.effectVolume);
};
t.prototype.resumeLastMusic = function() {
if ("" !== this.curMusicUrl) {
var t = this.curMusicUrl;
this.curMusicUrl = "";
this.playMusic(t);
}
};
t.prototype.playEffect = function(t, e, o) {
var i = this;
void 0 === e && (e = !1);
void 0 === o && (o = null);
if (t) {
var a = t.split("_wav");
a.length > 1 && (t = a[0]);
var s = this;
cc.audioEngine.getEffectsVolume() != n.default.effectVolume && cc.audioEngine.setEffectsVolume(n.default.effectVolume);
o || (o = cc.assetManager.getBundle("sfx"));
return new Promise(function(a) {
if (n.default.isEffectOn) if (s.loadedEffects[t]) {
var l = cc.audioEngine.playEffect(s.loadedEffects[t], e);
s.loadedEffectIds[t] || (s.loadedEffectIds[t] = []);
s.loadedEffectIds[t].push(l);
cc.audioEngine.setFinishCallback(l, function() {
i.loadedEffectIds[t].splice(i.loadedEffectIds[t].indexOf(l), 1);
});
a(l);
} else {
if (!o.getInfoWithPath(t)) {
cc.log("can't find effect, url: " + t);
a(0);
return;
}
o.load(t, cc.AudioClip, function(o, n) {
if (o) {
cc.log(o);
r.default.show(t, 7);
a(0);
} else {
s.loadedEffects[t] = n;
var l = cc.audioEngine.playEffect(s.loadedEffects[t], e);
s.loadedEffectIds[t] || (s.loadedEffectIds[t] = []);
s.loadedEffectIds[t].push(l);
cc.audioEngine.setFinishCallback(l, function() {
i.loadedEffectIds[t].splice(i.loadedEffectIds[t].indexOf(l), 1);
});
a(l);
}
});
}
});
}
};
t.prototype.stopEffectById = function(t) {
for (var e in this.loadedEffectIds) {
var o = this.loadedEffectIds[e], i = o.indexOf(t);
if (i >= 0) {
o.splice(i, 1);
cc.audioEngine.stopEffect(t);
break;
}
}
};
t.prototype.stopEffect = function(t) {
if (this.loadedEffectIds[t] && this.loadedEffectIds[t].length > 0) {
for (var e = 0; e < this.loadedEffectIds[t].length; e++) cc.audioEngine.stopEffect(this.loadedEffectIds[t][e]);
this.loadedEffectIds[t] = [];
}
};
t.prototype.changeMusicVolume = function(t) {
n.default.isMusicOn = t > 0;
n.default.musicVolume = t;
var e = cc.audioEngine.isMusicPlaying();
!e && t > 0 ? cc.audioEngine.resumeMusic() : e && t <= 0 && cc.audioEngine.pauseMusic();
cc.audioEngine.setMusicVolume(t);
};
t.prototype.changeEffectVolume = function(t) {
n.default.isEffectOn = t > 0;
cc.audioEngine.setEffectsVolume(t);
n.default.effectVolume = t;
this.turnEffectSwitch(t > 0);
};
t.prototype.turnMusicSwitch = function(t) {
n.default.isMusicOn = t;
t ? this.resumeMusic() : this.pauseMusic();
};
t.prototype.turnEffectSwitch = function(t) {
n.default.isEffectOn = t;
};
t.prototype.unloadAllEffects = function() {
for (var t in this.loadedEffects) cc.assetManager.releaseAsset(this.loadedEffects[t]);
this.loadedEffects = {};
this.loadedEffectIds = {};
this.curMusicUrl = "";
};
t.prototype.stopEffects = function() {
for (var t in this.loadedEffectIds) {
for (var e = 0; e < this.loadedEffectIds[t].length; e++) cc.audioEngine.stopEffect(this.loadedEffectIds[t][e]);
cc.assetManager.releaseAsset(this.loadedEffects[t]);
}
this.loadedEffectIds = {};
this.loadedEffects = {};
};
t.prototype.addAudioSource = function(t, e) {
this.aSrcs[t] = e;
};
t.prototype.removeAudioSource = function(t) {
this.aSrcs.hasOwnProperty(t) && delete this.aSrcs[t];
};
t.prototype.eachASCall = function(t) {
for (var e in this.aSrcs) {
var o = this.aSrcs[e];
cc.isValid(o, !0) && t(o);
}
};
return t;
}();
o.SoundMgr = new a();
cc._RF.pop();
}, {
"./DebugMgr": "DebugMgr",
"./GameSettings": "GameSettings"
} ],