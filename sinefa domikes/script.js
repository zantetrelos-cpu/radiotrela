var d = function () {
  var h = true;
  return function (i, j) {
    var l = {
      jbVNT: "3|1|0|4|2",
      nJsLh: "show",
      YZZqw: "bannedPanel",
      wCzir: "emojiPanel",
      nAYYJ: "videoPermPanel"
    };
    var m = h ? function () {
      var o = {
        lgxGL: function (r, s, t) {
          return r(s, t);
        },
        HNPNt: function (r, s) {
          return r !== s;
        },
        IxDtZ: function (r) {
          return r();
        }
      };
      if (j) {
        var p = j.apply(i, arguments);
        j = null;
        return p;
      }
    } : function () {};
    h = false;
    return m;
  };
}();
var c = d(this, function () {
  if (c.bind().toString().indexOf("\n") !== -1) {
    return;
  }
  return c.toString().search("(((.+)+)+)+$").toString().constructor(c).search("(((.+)+)+)+$");
});
c();
var b = function () {
  var h = {
    cQBxI: "UTCBf",
    iIlTg: "welcomeOverlay",
    CnpSk: "show",
    uXJaR: function (k, l) {
      return k === l;
    },
    SjduX: "uhNnY"
  };
  var i = h;
  var j = true;
  return function (k, l) {
    if (i.uXJaR("uhNnY", i.SjduX)) {
      var m = j ? function () {
        if (l) {
          if (i.cQBxI !== "UTCBf") {
            j += k[l] || 0;
          } else {
            var o = l.apply(k, arguments);
            l = null;
            return o;
          }
        }
      } : function () {};
      j = false;
      return m;
    } else {
      h.getElementById(i.iIlTg).classList.add(i.CnpSk);
    }
  };
}();
var a = b(this, function () {
  var h;
  try {
    var i = Function("return (function() {}.constructor(\"return this\")( ));");
    h = i();
  } catch (s) {
    h = window;
  }
  var j = h.console = h.console || {};
  var k = ["log", "warn", "info", "error", "exception", "table", "trace"];
  for (var l = 0; l < k.length; l++) {
    var o = b.constructor.prototype.bind(b);
    var q = k[l];
    var p = j[q] || o;
    o.__proto__ = b.bind(b);
    o.toString = p.toString.bind(p);
    j[q] = o;
  }
});
a();
const firebaseConfig = {
  apiKey: "AIzaSyCBSduuXA59rSwm_siZ_o7vMzWi-c4esNY",
  authDomain: "radiochatlive2.firebaseapp.com",
  databaseURL: "https://radiochatlive2-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "radiochatlive2",
  storageBucket: "radiochatlive2.firebasestorage.app",
  messagingSenderId: "872129194132",
  appId: "1:872129194132:web:09255f2edfd3ec2237ec81"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
var currentUser = "";
var currentUid = "";
var currentSessionId = "";
var onlineUsers = {};
var userAvatars = {};
var isAdmin = false;
var currentPrivateChat = null;
var currentPrivateChatName = null;
var pendingPrivateNotif = null;
var bannedUsersList = [];
var pendingBanUsername = null;
var isPlayerOpen = false;
var isPlayerLoaded = false;
var isAvatarUploading = false;
var connectTime = 0;
var unreadPrivateMessages = {};
var localPeer = null;
var currentCall = null;
var localStream = null;
var peerReady = false;
var isUserBusy = false;
var activeCallPartnerUid = null;
var callWasRejected = false;
var radioMutedByTV = false;
if (!localStorage.getItem("chat_device_unique_id")) {
  var fixedId = "device_" + Math.random().toString(36).substr(2, 9) + "_" + Date.now();
  localStorage.setItem("chat_device_unique_id", fixedId);
}
currentSessionId = localStorage.getItem("chat_device_unique_id");
function showLoginError(g) {
  var i = document.getElementById("err");
  var j = document.getElementById("loginBox");
  i.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg> <span>${g}</span>`;
  i.style.display = "flex";
  j.classList.remove("shake");
  j.offsetWidth;
  j.classList.add("shake");
  setTimeout(() => {
    j.classList.remove("shake");
  }, 500);
}
function ensureAdminOnline() {
  if (currentUser && isAdmin) {
    var k = userAvatars[currentUid] || localStorage.getItem("user_avatar_" + currentUid) || null;
    var l = {
      avatar: k
    };
    db.ref("users/" + currentUid).update(l);
  }
}
function togglePlayer() {
  if (isPlayerOpen) {
    closePlayer();
  } else {
    openPlayer();
  }
}
function openPlayer() {
  if (!isPlayerLoaded) {
    document.getElementById("playerIframe").src = "player/player.html";
    isPlayerLoaded = true;
  }
  document.getElementById("playerPanel").classList.add("show");
  isPlayerOpen = true;
  document.getElementById("radioBtn").classList.add("playing");
  setTimeout(function () {
    var j = document.getElementById("playerIframe");
    if (j && j.contentWindow) {
      j.contentWindow.postMessage({
        type: "PLAYER_VISIBLE",
        visible: true
      }, "*");
    }
  }, 50);
}
function closePlayer() {
  document.getElementById("playerPanel").classList.remove("show");
  isPlayerOpen = false;
  if (isPlayerLoaded) {
    document.getElementById("radioBtn").classList.remove("playing");
  }
  var n = document.getElementById("playerIframe");
  if (n && n.contentWindow) {
    n.contentWindow.postMessage({
      type: "PLAYER_VISIBLE",
      visible: false
    }, "*");
  }
}
function disconnectPlayer() {
  document.getElementById("playerPanel").classList.remove("show");
  document.getElementById("playerIframe").src = "";
  isPlayerOpen = false;
  isPlayerLoaded = false;
  document.getElementById("radioBtn").classList.remove("playing");
}
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebarOverlay").classList.toggle("show");
}
function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("show");
}
var notificationSound = new Audio("https://cdn.pixabay.com/audio/2024/02/08/audio_b7f03fb030.mp3");
var soundVolume = 1;
var soundStates = [{
  volume: 1,
  icon: "🔊"
}, {
  volume: 0.3,
  icon: "🔉"
}, {
  volume: 0,
  icon: "🔇"
}];
var currentSoundState = 0;
function loadSoundSettings() {
  var h = localStorage.getItem("chat_sound_volume");
  if (h !== null) {
    currentSoundState = parseInt(h);
    soundVolume = soundStates[currentSoundState].volume;
    notificationSound.volume = soundVolume;
    updateSoundButton();
  }
}
function updateSoundButton() {
  document.getElementById("soundBtn").textContent = soundStates[currentSoundState].icon;
}
function toggleSound() {
  currentSoundState = (currentSoundState + 1) % soundStates.length;
  soundVolume = soundStates[currentSoundState].volume;
  notificationSound.volume = soundVolume;
  localStorage.setItem("chat_sound_volume", currentSoundState);
  updateSoundButton();
}
function playNotificationSound() {
  if (soundVolume > 0) {
    notificationSound.currentTime = 0;
    notificationSound.play().catch(j => {});
  }
}
var emojiCategories = {
  smileys: ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰", "😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐", "🤓", "😎", "🥸", "🥳", "😏", "😒", "😞", "😔", "😟", "😕", "🙁", "😖", "😫", "😩", "🥺", "😭", "😤", "😠", "😡", "🤬", "😳", "🥶", "😨", "😰", "😥", "😓", "🤗", "🤔", "🤫", "😶", "😐", "😑", "😬", "🙄", "😯", "😧", "😮", "😲", "😴", "🤤", "😵", "🤐", "🥴", "🤮", "🤧", "😷", "🤒", "🤕", "🤑", "🤠", "😈", "👿", "💩", "💀", "☠️", "👽", "🤖", "😺", "😸", "😹", "😻", "😼", "😽", "🙀", "😿", "😾", "🙈", "🙉", "🙊"],
  animals: ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷", "🐸", "🐵", "🙈", "🙉", "🙊", "🐔", "🐧", "🐦", "🐤", "🐣", "🦆", "🦅", "🦉", "🦇", "🐺", "🦄", "🐝", "🦋", "🐌", "", "🐜", "🦟", "🦗", "🕷️", "🦂", "🐢", "🐍", "🦎", "🦖", "🦕", "🐙", "🦑", "🦐", "🦞", "🦀", "🐡", "🐠", "🐟", "🐬", "🐳", "🐋", "🦈", "🐊", "🐅", "🐆", "🦓", "🦍", "🦧", "🐘", "🦛", "🦏", "🐪", "🐫", "🦒", "🦘", "🐃", "🐂", "🐄", "🐎", "🐖", "🐏", "🐑", "🦙", "🐐", "🦌", "🐕", "🐩", "🦮", "🐈", "🐓", "🦃", "🦚", "🦜", "🦢", "🦩", "🕊️", "🐇", "🦝", "🦨", "🦡", "🦦", "🦥", "🐁", "🐀", "🐿️", "🦔", "🐾", "🐉", "🐲"],
  food: ["🍏", "🍎", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🫐", "🍈", "🍒", "🍑", "🥭", "🍍", "🥥", "🥝", "🍅", "🍆", "🥑", "🥦", "🥬", "🥒", "🌶️", "🫑", "🌽", "🥕", "🫒", "🧄", "🧅", "🥔", "🍠", "🥐", "🥖", "🍞", "🥨", "🧀", "🥚", "🍳", "🧈", "🥞", "🧇", "🥓", "🌭", "🍔", "🍟", "🍕", "🫓", "🥙", "🌮", "🌯", "🫔", "🥗", "🥘", "🫕", "🥫", "🍝", "🍜", "🍲", "🍛", "🍣", "🍱", "🥟", "", "🍤", "🍙", "🍘", "🍥", "🥠", "🥮", "🍢", "🍡", "🍧", "🍨", "🍦", "🥧", "🧁", "🍰", "🎂", "🍮", "🍭", "🍬", "🍫", "🍿", "🍩", "🍪", "🌰", "🥜", "🍯", "🥛", "🫗", "🍼", "🫖", "☕", "🍵", "🧃", "🥤", "🧋", "🍶", "🍺", "🍻", "🥂", "🍷", "🥃", "🍸", "🍹", "🧉", "🍾", "🧊", "🥄", "🍴", "🍽️", "🥣", "🥡", "🥢", "🧂"],
  activities: ["⚽", "🏀", "🏈", "⚾", "🥎", "🎾", "🏐", "🏉", "🥏", "🎱", "🪀", "🏓", "🏸", "🏒", "🏑", "🥍", "🏏", "🪃", "🥅", "⛳", "🪁", "🏹", "🎣", "🤿", "🥊", "🥋", "🎽", "🛹", "🛼", "🛷", "⛸️", "🥌", "🎿", "⛷️", "🏂", "🪂", "🏋️", "🤼", "🤸", "⛹️", "🤺", "🤾", "🏌️", "🏇", "🧘", "🏄", "🏊", "🤽", "🚣", "🧗", "🚵", "🚴", "🏆", "🥇", "🥈", "🥉", "🏅", "🎖️", "🏵️", "🎗️", "🎫", "🎟️", "🎪", "🤹", "🎭", "🩰", "🎨", "🎬", "🎤", "🎧", "🎼", "🎹", "🥁", "🪘", "🎷", "🎺", "🪗", "🎸", "🪕", "🎻", "🎲", "♟️", "🎯", "🎳", "🎮", "🎰", "🧩"],
  travel: ["🚗", "🚕", "🚙", "🚌", "🚎", "🏎️", "🚓", "🚑", "🚒", "🚐", "🛻", "🚚", "🚛", "🚜", "🏍️", "🛵", "🚲", "🛴", "🛺", "🚨", "🚔", "🚍", "🚖", "🚘", "🚡", "🚠", "🚟", "🚃", "🚋", "🚞", "🚝", "🚄", "🚅", "🚈", "🚇", "🚆", "🚉", "✈️", "🛫", "🛬", "🛩️", "💺", "🛰️", "🚀", "🛸", "🚁", "🛶", "⛵", "🚤", "🛥️", "🛳️", "⛴️", "🚢", "⚓", "🪝", "⛽", "🚧", "🚦", "🚥", "🗺️", "🗿", "🗽", "🗼", "🏰", "🏯", "🏟️", "🎡", "🎢", "🎠", "⛲", "⛱️", "🏖️", "🏝️", "🏜️", "🌋", "⛰️", "🏔️", "🗻", "🏕️", "⛺", "🛖", "🏠", "🏡", "🏘️", "🏚️", "🏗️", "🏭", "🏢", "🏬", "🏣", "🏤", "🏥", "🏦", "🏨", "🏪", "🏫", "🏩", "💒", "🏛️", "⛪", "🕌", "🕍", "🛕", "🕋", "⛩️", "🛤️", "🛣️", "🗾", "🎑", "🏞️", "🌅", "🌄", "🌠", "🎇", "🎆", "🌇", "🌆", "🏙️", "🌃", "🌌", "🌉", "🌁"],
  objects: ["⌚", "📱", "📲", "💻", "⌨️", "🖥️", "🖨️", "🖱️", "🖲️", "🕹️", "🗜️", "💽", "💾", "💿", "📀", "📼", "📷", "📸", "📹", "🎥", "📽️", "🎞️", "📞", "☎️", "📟", "📠", "📺", "📻", "🎙️", "🎚️", "🎛️", "🧭", "⏱️", "⏲️", "⏰", "🕰️", "⌛", "⏳", "📡", "🔋", "🔌", "💡", "🔦", "🕯️", "🪔", "🧯", "🛢️", "💸", "💵", "💴", "💶", "💷", "🪙", "💰", "💳", "💎", "⚖️", "🪜", "🧰", "🪛", "🔧", "🔨", "⚒️", "🛠️", "⛏️", "🪚", "🔩", "⚙️", "🪤", "🧱", "⛓️", "🧲", "🔫", "💣", "🧨", "🪓", "🔪", "🗡️", "⚔️", "🛡️", "🚬", "⚰️", "🪦", "⚱️", "🏺", "🔮", "📿", "🧿", "💈", "⚗️", "🔭", "🔬", "🕳️", "🩹", "🩺", "💊", "💉", "🩸", "🧬", "🦠", "🧫", "🧪", "🌡️", "🧹", "🪠", "🧺", "🧻", "🚽", "🚰", "🚿", "🛁", "🛀", "🧼", "🪥", "🪒", "🧽", "🪣", "🧴", "🛎️", "🔑", "🗝️", "🚪", "🪑", "🛋️", "🛏️", "🛌", "🧸", "🪆", "🖼️", "🪞", "🪟", "🛍️", "🛒", "🎁", "🎈", "🎏", "🎀", "🪄", "🪅", "🎊", "🎉", "🎎", "🏮", "🎐", "🧧", "✉️", "📩", "📨", "📧", "💌", "📥", "📤", "📦", "🏷️", "🪧", "📪", "📫", "📬", "📭", "📮", "📯", "📜", "📃", "📄", "📑", "🧾", "📊", "📈", "📉", "🗒️", "🗓️", "📆", "📅", "🗑️", "📇", "🗃️", "🗳️", "🗄️", "📋", "📁", "📂", "🗂️", "🗞️", "📰", "📓", "📔", "📒", "📕", "📗", "📘", "📙", "📚", "📖", "🔖", "🧷", "🔗", "📎", "🖇️", "📐", "📏", "🧮", "📌", "📍", "✂️", "🖊️", "🖋️", "✒️", "🖌️", "🖍️", "📝", "✏️", "🔍", "🔎", "🔏", "🔐", "🔒", "🔓"],
  symbols: ["❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "🤎", "💔", "❣️", "💕", "💞", "💓", "💗", "💖", "💘", "💝", "💟", "☮️", "✝️", "☪️", "🕉️", "☸️", "✡️", "🔯", "🕎", "☯️", "☦️", "🛐", "⛎", "♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓", "🆔", "⚛️", "🉑", "☢️", "☣️", "📴", "📳", "🈶", "🈚", "🈸", "🈺", "🈷️", "✴️", "🆚", "💮", "🉐", "㊙️", "㊗️", "🈴", "🈵", "🈹", "🈲", "🅰️", "🅱️", "🆎", "🆑", "🅾️", "🆘", "❌", "⭕", "🛑", "⛔", "📛", "🚫", "💯", "💢", "♨️", "🚷", "🚯", "🚳", "🚱", "🔞", "📵", "🚭", "❗", "❕", "❓", "❔", "‼️", "⁉️", "🔅", "🔆", "〽️", "⚠️", "🚸", "🔱", "⚜️", "🔰", "♻️", "✅", "🈯", "💹", "❇️", "✳️", "❎", "🌐", "💠", "Ⓜ️", "🌀", "💤", "🏧", "🚾", "♿", "🅿️", "🛗", "🈳", "🈂️", "🛂", "🛃", "🛄", "🛅", "🚹", "🚺", "🚼", "⚧️", "🚻", "🚮", "🎦", "📶", "🈁", "🔣", "ℹ️", "🔤", "🔡", "🔠", "🆖", "🆗", "🆙", "🆒", "🆕", "🆓", "0️⃣", "1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟", "🔢", "#️⃣", "*️⃣", "⏏️", "▶️", "⏸️", "⏯️", "⏹️", "⏺️", "⏭️", "⏮️", "⏩", "⏪", "⏫", "⏬", "◀️", "🔼", "🔽", "➡️", "⬅️", "⬆️", "⬇️", "↗️", "↘️", "↙️", "↖️", "↕️", "↔️", "↪️", "↩️", "⤴️", "⤵️", "🔀", "🔁", "🔂", "🔄", "🔃", "🎵", "🎶", "➕", "➖", "➗", "✖️", "♾️", "💲", "💱", "™️", "©️", "®️", "👁️‍🗨️", "🔚", "🔙", "🔛", "🔝", "🔜", "〰️", "➰", "➿", "✔️", "☑️", "🔘", "🔴", "🟠", "🟡", "🟢", "🔵", "🟣", "⚫", "⚪", "🟤", "🔺", "🔻", "🔸", "🔹", "🔶", "🔷", "🔳", "🔲", "▪️", "▫️", "◾", "◽", "◼️", "◻️", "🟥", "🟧", "🟨", "🟩", "🟦", "🟪", "⬛", "⬜", "🟫", "🔈", "🔇", "🔉", "🔊", "🔔", "🔕", "📣", "📢", "👁️‍🗨️", "💬", "💭", "🗯️", "♠️", "♣️", "♥️", "♦️", "🃏", "🎴", "🀄", "🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗", "🕘", "🕙", "🕚", "🕛"]
};
Object.keys(emojiCategories).forEach(g => {
  var i = document.getElementById(g);
  emojiCategories[g].forEach(j => {
    var n = document.createElement("span");
    n.className = "emoji";
    n.textContent = j;
    n.onclick = function () {
      document.getElementById("msgInput").value += j;
      document.getElementById("msgInput").focus();
    };
    i.appendChild(n);
  });
});
document.querySelectorAll(".emoji-tab").forEach(h => {
  h.addEventListener("click", function () {
    document.querySelectorAll(".emoji-tab").forEach(m => m.classList.remove("active"));
    document.querySelectorAll(".emoji-category").forEach(m => m.classList.remove("active"));
    this.classList.add("active");
    document.getElementById(this.dataset.category).classList.add("active");
  });
});
function toggleBgControls() {
  document.getElementById("bgControlsPanel").classList.toggle("show");
  document.getElementById("bannedPanel").classList.remove("show");
  document.getElementById("emojiPanel").classList.remove("show");
  document.getElementById("videoPermPanel").classList.remove("show");
  document.getElementById("privatePermPanel").classList.remove("show");
}
function updateBackground() {
  var q = document.getElementById("bgPositionX").value;
  var p = document.getElementById("bgBrightness").value;
  var n = document.getElementById("bgBlur").value;
  var m = document.getElementById("bgOverlay").value;
  document.getElementById("bgContainer").style.backgroundPosition = q + "% center";
  document.getElementById("bgContainer").style.filter = "brightness(" + p + "%) blur(" + n + "px)";
  document.querySelector(".bg-overlay").style.background = "rgba(15, 15, 30, " + m / 100 + ")";
  document.getElementById("posValue").textContent = q + "%";
  document.getElementById("brightValue").textContent = p + "%";
  document.getElementById("blurValue").textContent = n + "px";
  document.getElementById("overlayValue").textContent = m + "%";
  var o = {
    posX: q,
    brightness: p,
    blur: n,
    overlay: m
  };
  localStorage.setItem("bg_settings", JSON.stringify(o));
}
function loadBgSettings() {
  var j = localStorage.getItem("bg_settings");
  if (j) {
    var m = JSON.parse(j);
    document.getElementById("bgPositionX").value = m.posX || 50;
    document.getElementById("bgBrightness").value = m.brightness || 100;
    document.getElementById("bgBlur").value = m.blur || 0;
    document.getElementById("bgOverlay").value = m.overlay || 70;
    updateBackground();
  }
}
async function uploadToImgur(h) {
  const j = new FormData();
  j.append("image", h);
  const k = await fetch("https://api.imgur.com/3/image", {
    method: "POST",
    headers: {
      Authorization: "Client-ID 546c25a59c58ad7"
    },
    body: j
  });
  const l = await k.json();
  if (l.success) {
    var m = {
      link: l.data.link,
      deletehash: l.data.deletehash
    };
    return m;
  } else {
    throw new Error("Αποτυχία ανεβάσματος");
  }
}
async function checkIfBanned(g) {
  return new Promise(i => {
    db.ref("banned_users/" + g.toLowerCase()).once("value", k => {
      i(k.exists());
    });
  });
}
async function banUser(h) {
  pendingBanUsername = h;
  document.getElementById("banTypeText").textContent = `Θέλεις να μπανάρεις τον "${h}";`;
  document.getElementById("banTypeOverlay").classList.add("show");
}
async function confirmBan() {
  if (!pendingBanUsername) {
    return;
  }
  document.getElementById("banTypeOverlay").classList.remove("show");
  var j = pendingBanUsername;
  pendingBanUsername = null;
  try {
    db.ref("banned_users/" + j.toLowerCase()).set({
      banned_by: currentUser,
      ban_type: "username",
      banned_at: Date.now()
    });
    alert("🚫 Banned!");
    loadBannedUsers();
    ensureAdminOnline();
  } catch (k) {
    alert("Σφάλμα: " + k.message);
  }
}
function cancelBan() {
  pendingBanUsername = null;
  document.getElementById("banTypeOverlay").classList.remove("show");
}
async function unbanUser(g) {
  if (!confirm("Αφαίρεση ban;")) {
    return;
  }
  try {
    db.ref("banned_users/" + g.toLowerCase()).remove();
    alert("✅ Αφαιρέθηκε!");
    loadBannedUsers();
    renderBannedUsersPanel();
    ensureAdminOnline();
  } catch (k) {
    alert("Σφάλμα: " + k.message);
  }
}
async function loadBannedUsers() {
  return new Promise(h => {
    db.ref("banned_users").once("value", i => {
      bannedUsersList = [];
      i.forEach(j => {
        bannedUsersList.push({
          username: j.key,
          ...j.val()
        });
      });
      h();
    });
  });
}
function renderBannedUsersPanel() {
  var h = document.getElementById("bannedUsersList");
  h.innerHTML = "";
  if (bannedUsersList.length === 0) {
    h.innerHTML = "<div class=\"no-banned\">Δεν υπάρχουν banned 🎉</div>";
    return;
  }
  bannedUsersList.forEach(j => {
    var m = document.createElement("div");
    m.className = "banned-user-item";
    var n = new Date(j.banned_at).toLocaleString("el");
    m.innerHTML = `<div class="banned-user-info"><div class="banned-user-name"> ${escapeHtml(j.username)}</div><div class="banned-user-time">${n}</div></div><button class="unban-btn" onclick="unbanUser(this.dataset.user)" data-user="${escapeHtml(j.username)}">Unban</button>`;
    h.appendChild(m);
  });
}
function toggleBannedPanel() {
  var h = document.getElementById("bannedPanel");
  h.classList.toggle("show");
  document.getElementById("bgControlsPanel").classList.remove("show");
  document.getElementById("emojiPanel").classList.remove("show");
  document.getElementById("videoPermPanel").classList.remove("show");
  document.getElementById("privatePermPanel").classList.remove("show");
  if (h.classList.contains("show")) {
    loadBannedUsers().then(() => renderBannedUsersPanel());
  }
}
function handleBannedWhileOnline() {
  document.getElementById("banNotifOverlay").classList.add("show");
  setTimeout(async () => {
    try {
      db.ref("users/" + currentUid).remove();
      localStorage.removeItem("chat_uid");
      localStorage.removeItem("chat_username");
      localStorage.removeItem("chat_password");
      currentUser = "";
      currentUid = "";
      isAdmin = false;
      document.getElementById("chatApp").style.display = "none";
      document.getElementById("banNotifOverlay").classList.remove("show");
      document.getElementById("loginDiv").style.display = "flex";
    } catch (l) {}
  }, 3000);
}
function subscribeToBans() {
  db.ref("banned_users").on("child_added", h => {
    if (h.key.toLowerCase() === currentUser.toLowerCase()) {
      handleBannedWhileOnline();
    }
  });
  db.ref("banned_users").on("child_removed", () => {
    if (isAdmin && document.getElementById("bannedPanel").classList.contains("show")) {
      loadBannedUsers().then(() => renderBannedUsersPanel());
    }
  });
}
async function handleAvatarUpload(h) {
  var i = {
    ZFmQm: "⏳ Δεν απάντησε / Απασχολημένος",
    Fhfuw: function (q, r, s) {
      return q(r, s);
    },
    DogVU: function (q, r) {
      return q === r;
    },
    eCtqG: "yyjRN",
    EyEEy: ".user-name",
    RrPkz: ".avatar",
    KPaJK: "1|2|6|0|5|7|4|3",
    YQZUE: "auto",
    GNaxw: "none",
    KNVor: "tvPopup",
    Ybdij: "show",
    YgMLm: "tvBtn",
    dyJGX: "tvIframe",
    qREIW: "sakis tv/tv.html",
    OHVCc: "playerIframe",
    KhnOh: function (q, r) {
      return q !== r;
    },
    DTkPP: function (q, r) {
      return q(r);
    },
    DqLaA: function (q, r) {
      return q + r;
    },
    hKrNp: function (q, r) {
      return q + r;
    },
    NAgkK: "return (function() ",
    wATtc: "{}.constructor(\"return this\")( )",
    kiRrM: function (q) {
      return q();
    },
    nzVjE: "⏳ Περιμένετε!",
    OgXGr: function (q, r) {
      return q > r;
    },
    cnfWG: function (q, r) {
      return q * r;
    },
    UpEKc: "Max 20MB!",
    YxTeE: "loading",
    cVVCb: "<div class=\"avatar-spinner\"></div>",
    PWmMc: "/avatar",
    WORsz: function (q) {
      return q();
    },
    FCGHw: "✅ Η φωτογραφία σου ενημερώθηκε!",
    ouLJt: "JoKYf",
    eSaSg: function (q, r) {
      return q(r);
    },
    yghjG: "CDhYv",
    iixcH: "MzaKq",
    PXxCz: function (q, r) {
      return q !== r;
    },
    oRyNV: "oXeWe"
  };
  var j = h.target.files[0];
  if (!j) {
    return;
  }
  if (isAvatarUploading) {
    i.DTkPP(alert, i.nzVjE);
    h.target.value = "";
    return;
  }
  if (i.OgXGr(j.size, i.cnfWG(20480, 1024))) {
    i.DTkPP(alert, i.UpEKc);
    h.target.value = "";
    return;
  }
  isAvatarUploading = true;
  var k = document.querySelectorAll(".user-item");
  var l = null;
  k.forEach(q => {
    var r = {
      LOFZb: "remoteVideo",
      LxhiI: i.ZFmQm,
      DIkfv: function (u, v, w) {
        return i.Fhfuw(u, v, w);
      }
    };
    if (i.DogVU("Ajurc", i.eCtqG)) {
      if (n && o && !p.getElementById(r.LOFZb).srcObject) {
        u.getElementById("videoCallStatus").textContent = r.LxhiI;
        try {
          y.close();
        } catch (u) {}
        r.DIkfv(w, x, 1200);
      }
    } else {
      var s = q.querySelector(i.EyEEy);
      if (s && s.textContent === currentUser) {
        l = q.querySelector(i.RrPkz);
      }
    }
  });
  var m = l ? l.innerHTML : "";
  if (l) {
    l.classList.add(i.YxTeE);
    l.innerHTML = i.cVVCb;
  }
  try {
    var n = await i.DTkPP(uploadToImgur, j);
    userAvatars[currentUid] = n.link;
    localStorage.setItem(i.DqLaA("user_avatar_", currentUid), n.link);
    db.ref(i.DqLaA("registered_users/", currentUid) + i.PWmMc).set(n.link);
    var o = {
      avatar: n.link
    };
    db.ref(i.hKrNp("users/", currentUid)).update(o);
    i.WORsz(updateUserList);
    i.DTkPP(alert, i.FCGHw);
  } catch (q) {
    if (i.DogVU(i.ouLJt, "cjXSJ")) {
      var r = i.KPaJK.split("|");
      var s = 0;
      while (true) {
        switch (r[s++]) {
          case "0":
            x = y.clientX;
            continue;
          case "1":
            s = true;
            continue;
          case "2":
            t = u.offsetWidth;
            continue;
          case "3":
            D.preventDefault();
            continue;
          case "4":
            C.style.pointerEvents = i.YQZUE;
            continue;
          case "5":
            z = A.clientY;
            continue;
          case "6":
            v = w.offsetHeight;
            continue;
          case "7":
            B.style.pointerEvents = i.GNaxw;
            continue;
        }
        break;
      }
    } else {
      i.eSaSg(alert, i.hKrNp("Σφάλμα: ", q.message));
      if (l) {
        if (i.DogVU(i.yghjG, i.iixcH)) {
          const r = o.getElementById(i.KNVor);
          r.classList.add(i.Ybdij);
          p = true;
          q.getElementById(i.YgMLm).classList.add("playing");
          if (!r) {
            w.getElementById(i.dyJGX).src = i.qREIW;
            x = true;
          }
          var s = u.getElementById(i.OHVCc);
          if (s && s.contentWindow && s.src && i.KhnOh(s.src, "") && i.KhnOh(s.src, "about:blank")) {
            s.contentWindow.postMessage({
              type: "SET_RADIO_VOLUME",
              volume: 0
            }, "*");
            y = true;
          }
        } else {
          l.classList.remove(i.YxTeE);
          l.innerHTML = m;
        }
      }
    }
  } finally {
    if (i.PXxCz(i.oRyNV, i.oRyNV)) {
      var r = WfQQLW.DTkPP(i, WfQQLW.DqLaA(WfQQLW.hKrNp(WfQQLW.NAgkK, WfQQLW.wATtc), ");"));
      j = WfQQLW.kiRrM(r);
    } else {
      isAvatarUploading = false;
      h.target.value = "";
    }
  }
}
window.addEventListener("load", async function () {
  loadBgSettings();
  loadSoundSettings();
  var h = localStorage.getItem("chat_username");
  var i = localStorage.getItem("chat_password");
  if (h && i) {
    document.getElementById("userIn").value = h;
    document.getElementById("passIn").value = i;
    setTimeout(() => goChat(true), 300);
  }
});
function escapeHtml(h) {
  var k = document.createElement("div");
  k.textContent = h;
  return k.innerHTML.replace(/'/g, "&#39;").replace(/"/g, "&quot;");
}
function linkify(h) {
  var i = {
    nUVeT: "chat_username",
    nNOqK: "chat_password",
    FUXev: "chat_uid",
    RpVhz: function (l, m) {
      return l === m;
    },
    PBdDa: "Spndk",
    qcTKX: "http",
    zlHTB: function (l, m) {
      return l + m;
    },
    nkZrd: function (l, m) {
      return l + m;
    },
    mNwTB: function (l, m) {
      return l + m;
    },
    zZSZs: "<a href=\""
  };
  var j = i;
  var k = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;
  return h.replace(k, function (l) {
    var m = {
      ryLdH: j.nUVeT,
      aUIrF: j.nNOqK,
      FwBXb: j.FUXev
    };
    var n = m;
    if (j.RpVhz("Spndk", j.PBdDa)) {
      var o = l.startsWith(j.qcTKX) ? l : j.zlHTB("https://", l);
      return j.zlHTB(j.nkZrd(j.mNwTB(j.zZSZs, o) + "\" target=\"_blank\" style=\"color: #60a5fa; text-decoration: underline; word-break: break-all;\">", l), "</a>");
    } else {
      j.removeItem(n.ryLdH);
      k.removeItem(n.aUIrF);
      l.removeItem(n.FwBXb);
    }
  });
}
function getAvatarHtml(g, h) {
  var j = userAvatars[h] || localStorage.getItem("user_avatar_" + h);
  var k = g.toLowerCase() === "sakis";
  var l = k ? "msg-avatar admin-avatar" : "msg-avatar";
  if (j) {
    return `<div class="${l}"><img src="${j}" alt="${escapeHtml(g)}"></div>`;
  }
  return `<div class="${l}">${g.charAt(0).toUpperCase()}</div>`;
}
function uidMatches(g, h) {
  if (!g || !h) {
    return false;
  }
  g = String(g);
  h = String(h);
  return g === h || g.startsWith(h + "_") || h.startsWith(g + "_");
}
async function loadMessages() {
  var h = document.getElementById("msgContainer");
  h.innerHTML = "";
  db.ref("messages").limitToLast(50).once("value", i => {
    var j = {
      bjQWF: function (l, m) {
        return l === m;
      },
      HfQgI: "Enter",
      speRb: "passIn",
      quLJj: function (l, m, n) {
        return l(m, n);
      },
      jEkvj: "kNMHP"
    };
    i.forEach(l => {
      var m = l.val();
      m._id = l.key;
      j.quLJj(addMessageToUI, m, false);
    });
    setTimeout(() => {
      if (j.jEkvj !== j.jEkvj) {
        i.scrollTop = j.scrollHeight;
      } else {
        h.scrollTop = h.scrollHeight;
      }
    }, 100);
  });
}
async function loadPrivateMessages(g, h) {
  var j = document.getElementById("msgContainer");
  j.innerHTML = "";
  var k = [currentUid, g].sort().join("_");
  db.ref("private_messages/" + k).limitToLast(200).once("value", l => {
    l.forEach(o => {
      var p = o.val();
      p._id = o.key;
      addMessageToUI(p, true);
    });
    j.scrollTop = j.scrollHeight;
    db.ref("private_messages/" + k).orderByChild("receiverUid").equalTo(currentUid).once("value", o => {
      o.forEach(q => {
        if (!q.val().is_read) {
          q.ref.update({
            is_read: true
          });
        }
      });
    });
  });
}
function addMessageToUI(h, i) {
  var j = {
    zwCVB: "msgContainer",
    KhAWW: function (F, G) {
      return F === G;
    },
    fgyql: "[📞 CALL_CANCELLED]",
    tQAYX: "[📞 CALL_BUSY]",
    OuqAg: "div",
    TcFis: "unknown",
    MshcT: function (F, G) {
      return F + G;
    },
    viYzE: "msg",
    uabLM: " own",
    iwjWg: "data-msg-id",
    YhHFi: function (F, G, H) {
      return F(G, H);
    },
    OwOeo: "2-digit",
    PWBPe: "deZdr",
    KSbCQ: "private_messages/",
    qpnNx: "gYuSS",
    YBUMP: "VVfIB",
    AHOCQ: function (F, G) {
      return F(G);
    },
    wsTGE: function (F, G) {
      return F(G);
    },
    vRapL: function (F, G) {
      return F - G;
    },
    pFbFb: function (F, G) {
      return F - G;
    }
  };
  var k = document.getElementById(j.zwCVB);
  if (h._id) {
    var l = k.querySelector(`.msg[data-msg-id="${h._id}"]`);
    if (l) {
      return;
    }
  }
  var m = h.text || h.message || "";
  if (m === "[📞 CALL_REJECTED]" || j.KhAWW(m, j.fgyql) || j.KhAWW(m, j.tQAYX)) {
    return;
  }
  var n = document.createElement(j.OuqAg);
  var o = h.userName || h.senderName || h.user || h.sender || "Άγνωστος";
  var p = h.userId || h.senderUid || j.TcFis;
  var q = h.text || h.message || "";
  var r = h.image || h.image_data || null;
  var s = h._id;
  var t = h.imageDeletehash || null;
  var u = j.KhAWW(p, currentUid);
  n.className = j.MshcT(j.MshcT(j.viYzE, u ? j.uabLM : ""), i ? " private" : "");
  if (s) {
    n.setAttribute(j.iwjWg, s);
  }
  var v = j.YhHFi(getAvatarHtml, o, p);
  var w = {
    hour: j.OwOeo,
    minute: j.OwOeo
  };
  var x = new Date(h.timestamp || Date.now()).toLocaleTimeString("el", w);
  var y = "";
  if (r && isAdmin && t && s) {
    if (j.KhAWW(j.PWBPe, j.PWBPe)) {
      var z = i ? j.MshcT(j.MshcT(j.MshcT(j.KSbCQ, [h.senderUid, h.receiverUid].sort().join("_")), "/"), s) : j.MshcT("messages/", s);
      var A = z.replace(/'/g, "\\'");
      var B = t.replace(/'/g, "\\'");
      y = `<button class="delete-image-btn" onclick="deleteImage('${A}', '${B}', this)">🗑️ Διαγραφή</button>`;
    } else {
      i.getTracks().forEach(F => F.stop());
      j = null;
    }
  }
  var C = "";
  if (r) {
    C = `<div class="text"><img src="${r}" style="max-width:150px; border-radius:12px; display:block; margin:6px 0; cursor: pointer;" onclick="openImagePreview(this.src)">${y}</div>`;
  } else if (h.audioUrl) {
    if (j.KhAWW(j.qpnNx, j.YBUMP)) {
      h = false;
    } else {
      C = `<div class="text"><div class="msg-audio-wrapper"><audio controls src="${h.audioUrl}" preload="none"></audio></div></div>`;
    }
  } else {
    C = `<div class="text">${j.AHOCQ(linkify, j.wsTGE(escapeHtml, q))}</div>`;
  }
  n.innerHTML = `${v}<div class="msg-content"><div class="user">${j.AHOCQ(escapeHtml, o)}</div>${C}<div class="time">${x}</div></div>`;
  k.appendChild(n);
  var D = j.vRapL(j.pFbFb(k.scrollHeight, k.scrollTop), k.clientHeight) < 150;
  if (D) {
    requestAnimationFrame(() => {
      k.scrollTop = k.scrollHeight;
    });
  }
}
async function deleteImage(h, i, j) {
  var k = {
    IkeKg: function (n, o) {
      return n(o);
    },
    XhFfn: "⚠️ Διαγραφή ΤΕΛΕΙΩΣ από παντού;",
    JHoDu: function (n, o) {
      return n !== o;
    },
    lJlUn: "gxYnp",
    yHMra: "DELETE",
    CDrrD: "Client-ID 546c25a59c58ad7",
    gEuTI: function (n, o) {
      return n + o;
    },
    nnHKF: "Σφάλμα: ",
    aWYNx: "🗑️ Διαγραφή"
  };
  if (!k.IkeKg(confirm, k.XhFfn)) {
    return;
  }
  j.disabled = true;
  j.textContent = "⏳ Διαγραφή...";
  try {
    if (k.JHoDu("SvPLV", k.lJlUn)) {
      var l = {
        method: k.yHMra,
        headers: {}
      };
      l.headers.Authorization = k.CDrrD;
      await fetch(`https://api.imgur.com/3/image/${i}`, l);
      await db.ref(h).remove();
    } else {
      j = false;
      k.IkeKg(k, l);
    }
  } catch (n) {
    alert(k.gEuTI(k.nnHKF, n.message));
    j.disabled = false;
    j.textContent = k.aWYNx;
  }
}
async function sendMsg() {
  var j = document.getElementById("msgInput");
  var k = j.value.trim();
  if (!k) {
    return;
  }
  try {
    if (currentPrivateChat) {
      var l = [currentUid, currentPrivateChat].sort().join("_");
      db.ref("private_messages/" + l).push({
        senderUid: currentUid,
        senderName: currentUser,
        receiverUid: currentPrivateChat,
        receiverName: currentPrivateChatName,
        message: k,
        timestamp: Date.now(),
        is_read: false
      });
    } else {
      db.ref("messages").push({
        userId: currentUid,
        userName: currentUser,
        text: k,
        timestamp: Date.now()
      });
    }
    j.value = "";
  } catch (m) {
    alert("Σφάλμα: " + m.message);
  }
}
function toggleEmoji() {
  document.getElementById("emojiPanel").classList.toggle("show");
  document.getElementById("bannedPanel").classList.remove("show");
  document.getElementById("bgControlsPanel").classList.remove("show");
  document.getElementById("videoPermPanel").classList.remove("show");
  document.getElementById("privatePermPanel").classList.remove("show");
}
function showToast(g, h) {
  var j = document.getElementById("toastContainer");
  if (!j) {
    return;
  }
  var k = document.createElement("div");
  k.className = "toast";
  k.innerHTML = `<div class="toast-icon">💬</div><div class="toast-content"><div class="toast-title">Νέο Ιδιωτικό Μήνυμα</div><div class="toast-message">Από: ${escapeHtml(g)}</div></div>`;
  k.onclick = function () {
    startPrivateChat(h, g);
    if (k.parentNode === j) {
      j.removeChild(k);
    }
  };
  j.appendChild(k);
  setTimeout(function () {
    if (k.parentNode === j) {
      j.removeChild(k);
    }
  }, 10000);
}
function updateUserList() {
  var h = document.getElementById("userList");
  h.innerHTML = "";
  var i = Object.keys(onlineUsers).map(j => ({
    uid: j,
    ...onlineUsers[j]
  }));
  i.sort((j, k) => j.username.localeCompare(k.username));
  i.forEach(j => {
    var p = j.username;
    var q = j.uid;
    var t = document.createElement("div");
    t.className = "user-item";
    var r = p.charAt(0).toUpperCase();
    var x = p.toLowerCase() === "sakis";
    var v = x ? "avatar admin-avatar" : "avatar";
    var n = x ? "<span class=\"admin-badge\">👑 ADMIN</span>" : "";
    var o = unreadPrivateMessages[q] ? "<span class=\"unread-badge\">" + unreadPrivateMessages[q] + "</span>" : "";
    var w = userAvatars[q] ? `<div class="${v}" onclick="triggerAvatarUpload('${q}')" data-uid="${q}"><img src="${userAvatars[q]}">${q === currentUid ? "<div class=\"avatar-upload-hint\">📷</div>" : ""}</div>` : `<div class="${v}" onclick="triggerAvatarUpload('${q}')" data-uid="${q}">${r}${q === currentUid ? "<div class=\"avatar-upload-hint\">📷</div>" : ""}</div>`;
    var s = "";
    var m = "";
    if (q !== currentUid) {
      s = `<button class="private-lock-btn" onclick="startPrivateChat('${q}', '${escapeHtml(p)}')" title="Ιδιωτικό">🔒</button>`;
      if (isAdmin) {
        m = `<button class="ban-user-btn show" onclick="banUser('${escapeHtml(p)}')" title="Ban">🚫</button>`;
      }
    }
    t.innerHTML = `${w}<div class="user-info"><div class="user-name">${escapeHtml(p)}${n}${o}</div><div class="user-status">Online</div></div>${s}${m}`;
    h.appendChild(t);
  });
  document.getElementById("onlineNum").textContent = i.length;
  document.getElementById("userNum").textContent = i.length;
}
function triggerAvatarUpload(g) {
  if (isAvatarUploading) {
    alert("⏳ Περιμένετε!");
    return;
  }
  if (g === currentUid) {
    document.getElementById("avatarInput").click();
  }
}
function triggerImageUpload() {
  document.getElementById("imageUploadInput").click();
}
async function startPrivateChat(g, h) {
  if (g === currentUid) {
    return;
  }
  var l = await hasPrivateChatPermission(h);
  if (!l) {
    alert("⛔ Δεν έχεις δικαίωμα ιδιωτικού μηνύματος σε άλλους χρήστες!\nΜπορείς να μιλήσεις μόνο στον Διαχειριστή ή ζήτησε έγκριση.");
    return;
  }
  currentPrivateChat = g;
  currentPrivateChatName = h;
  if (unreadPrivateMessages[g]) {
    delete unreadPrivateMessages[g];
    updateUserList();
    updateUnreadBadge();
  }
  document.getElementById("chatMain").classList.add("private-mode");
  document.getElementById("privateHeader").classList.add("show");
  document.getElementById("mainHeader").style.display = "none";
  document.getElementById("privateWithUser").textContent = h;
  document.getElementById("msgInput").placeholder = "Γράψε ιδιωτικό...";
  document.getElementById("emojiPanel").classList.remove("show");
  if (window.innerWidth <= 768) {
    closeSidebar();
  }
  loadPrivateMessages(g, h);
}
function closePrivateChat() {
  currentPrivateChat = null;
  currentPrivateChatName = null;
  document.getElementById("chatMain").classList.remove("private-mode");
  document.getElementById("privateHeader").classList.remove("show");
  document.getElementById("mainHeader").style.display = "flex";
  document.getElementById("msgInput").placeholder = "Γράψε ένα μήνυμα...";
  loadMessages();
}
async function handleImageUpload(g) {
  var i = g.target.files[0];
  if (!i) {
    return;
  }
  if (!["image/jpeg", "image/png", "image/gif"].includes(i.type)) {
    alert("Μόνο JPG, PNG, GIF!");
    g.target.value = "";
    return;
  }
  if (i.size > 20971520) {
    alert("Max 20MB!");
    g.target.value = "";
    return;
  }
  var j = document.getElementById("imageBtn");
  var k = j.innerHTML;
  j.innerHTML = "<div class=\"spinner\"></div>";
  j.classList.add("loading");
  try {
    var o = await uploadToImgur(i);
    var q = o.link;
    var r = o.deletehash;
    var n = Date.now();
    if (currentPrivateChat) {
      var p = [currentUid, currentPrivateChat].sort().join("_");
      db.ref("private_messages/" + p).push({
        senderUid: currentUid,
        senderName: currentUser,
        receiverUid: currentPrivateChat,
        receiverName: currentPrivateChatName,
        message: "[📸 Εικόνα]",
        image: q,
        imageDeletehash: r,
        timestamp: n,
        is_read: false
      });
    } else {
      db.ref("messages").push({
        userId: currentUid,
        userName: currentUser,
        text: "[📸 Εικόνα]",
        image: q,
        imageDeletehash: r,
        timestamp: n
      });
    }
  } catch (t) {
    alert("Σφάλμα: " + t.message);
  } finally {
    j.innerHTML = k;
    j.classList.remove("loading");
    g.target.value = "";
  }
}
function subscribeToMessages() {
  db.ref("messages").on("value", h => {
    if (!h.exists() && !currentPrivateChat) {
      document.getElementById("msgContainer").innerHTML = "";
    }
  });
  db.ref("messages").on("child_added", h => {
    var j = {
      Uzaph: "2|6|3|7|4|1|0|5",
      zjvAw: "grabbing",
      cwogT: "tv-popup-close"
    };
    var k = h.val();
    k._id = h.key;
    if (k.timestamp && k.timestamp < connectTime) {
      return;
    }
    if (!currentPrivateChat) {
      addMessageToUI(k, false);
      if (k.userId !== currentUid) {
        playNotificationSound();
      }
    }
  });
  db.ref("messages").on("child_removed", h => {
    var i = h.key;
    if (!currentPrivateChat) {
      var j = document.querySelector(`.msg[data-msg-id="${i}"]`);
      if (j) {
        j.remove();
      }
    }
  });
  db.ref("private_messages").on("child_added", h => {
    var i = {
      dhVQl: function (l) {
        return l();
      },
      tUwHr: function (l, m) {
        return l(m);
      }
    };
    var j = h.key;
    if (!j.includes(currentUid)) {
      return;
    }
    db.ref("private_messages/" + j).on("child_added", l => {
      var m = {
        JQJRK: "userIn",
        XQVWh: "passIn",
        uoSbi: function (E, F) {
          return E(F);
        },
        xMDlO: function (E, F) {
          return E + F;
        },
        yUDhx: function (E) {
          return E();
        }
      };
      var n = l.val();
      n._id = l.key;
      if (n.timestamp && n.timestamp < connectTime) {
        return;
      }
      var o = n.message || "";
      if (o === "[📞 CALL_REJECTED]" || o === "[📞 CALL_CANCELLED]" || o === "[📞 CALL_BUSY]") {
        var p = uidMatches(n.receiverUid, currentUid);
        if (p) {
          var q = activeCallPartnerUid && uidMatches(n.senderUid, activeCallPartnerUid);
          var r = window.pendingIncomingCall && uidMatches(n.senderUid, window.pendingIncomingCall.callerUid);
          if (o === "[📞 CALL_REJECTED]" && q) {
            callWasRejected = true;
            if (currentCall) {
              try {
                currentCall.close();
              } catch (E) {}
            }
            var s = document.getElementById("videoCallStatus");
            if (s) {
              s.textContent = "❌ Η κλήση απορρίφθηκε";
            }
            setTimeout(function () {
              i.dhVQl(endVideoCall);
            }, 1800);
          }
          if (o === "[📞 CALL_CANCELLED]" && r) {
            var v = document.getElementById("incomingCallOverlay");
            if (v) {
              v.remove();
            }
            window.pendingIncomingCall = null;
            isUserBusy = false;
            activeCallPartnerUid = null;
          }
          if (o === "[📞 CALL_BUSY]" && q) {
            callWasRejected = true;
            if (currentCall) {
              try {
                currentCall.close();
              } catch (F) {}
            }
            var w = document.getElementById("videoCallStatus");
            if (w) {
              w.textContent = "🚫 Ο χρήστης είναι απασχολημένος";
            }
            setTimeout(function () {
              m.yUDhx(endVideoCall);
            }, 900);
          }
        }
        return;
      }
      var x = n.receiverUid === currentUid;
      var y = n.senderUid === currentUid;
      if (x && (!currentPrivateChat || currentPrivateChat !== n.senderUid)) {
        if (!unreadPrivateMessages[n.senderUid]) {
          unreadPrivateMessages[n.senderUid] = 0;
        }
        unreadPrivateMessages[n.senderUid]++;
        showToast(n.senderName, n.senderUid);
        playNotificationSound();
        updateUserList();
        updateUnreadBadge();
      }
      if (currentPrivateChat && (x || y)) {
        var B = [currentUid, currentPrivateChat].sort().join("_");
        if (j === B) {
          addMessageToUI(n, true);
          if (x) {
            l.ref.update({
              is_read: true
            });
          }
        }
      }
    });
    db.ref("private_messages/" + j).on("child_removed", l => {
      var m = l.key;
      var n = document.querySelector(`.msg[data-msg-id="${m}"]`);
      if (n) {
        n.remove();
      }
    });
  });
}
function setupPresenceInitial() {
  db.ref("users").on("value", h => {
    onlineUsers = {};
    h.forEach(j => {
      var l = j.val();
      if (l.uid && l.username) {
        onlineUsers[l.uid] = {
          username: l.username,
          avatar: l.avatar || null
        };
        if (l.avatar) {
          userAvatars[l.uid] = l.avatar;
          localStorage.setItem("user_avatar_" + l.uid, l.avatar);
        }
      }
    });
    updateUserList();
  });
}
async function registerUser() {
  var j = document.getElementById("userIn").value.trim();
  var n = document.getElementById("passIn").value.trim();
  if (!j || !n) {
    showLoginError("⚠️ Συμπλήρωσε όνομα και κωδικό!");
    return;
  }
  if (j.includes(":")) {
    showLoginError("⚠️ Το όνομα δεν μπορεί να περιέχει \":\"");
    return;
  }
  if (n.length < 3) {
    showLoginError("⚠️ Ο κωδικός πρέπει να είναι τουλάχιστον 3 χαρακτήρες!");
    return;
  }
  var o = await checkIfBanned(j);
  if (o) {
    showLoginError("🚫 Αυτό το όνομα είναι banned!");
    return;
  }
  var k = j.toLowerCase();
  var m = await db.ref("registered_users").orderByChild("username").equalTo(k).once("value");
  if (m.exists()) {
    showLoginError("❌ Αυτό το όνομα είναι ήδη κατοχυρωμένο!");
    return;
  }
  var l = "uid_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5);
  await db.ref("registered_users/" + l).set({
    username: j,
    password: n,
    avatar: null,
    created_at: Date.now(),
    can_video_call: true,
    can_private_chat: false
  });
  localStorage.setItem("chat_uid", l);
  localStorage.setItem("chat_username", j);
  localStorage.setItem("chat_password", n);
  alert("✅ Ο λογαριασμός δημιουργήθηκε.");
  window.location.reload();
}
async function goChat(g = false) {
  var h = {
    IXszE: "2|3|4|1|0|5",
    hWtyZ: "videoPermBtn",
    yVMTc: "show",
    ABYsL: "adminClearBtn",
    wpYJG: "bannedBtn",
    HDNKx: "privatePermBtn",
    TVqUr: function (s) {
      return s();
    },
    pHGbZ: function (s, t) {
      return s === t;
    },
    TQdOl: "unavailable-id",
    UAyqi: function (s, t) {
      return s + t;
    },
    EliLF: "stun:stun.l.google.com:19302",
    DNezy: "call",
    JhxOL: function (s, t) {
      return s !== t;
    },
    CdoOx: "peer-unavailable",
    POtHL: function (s, t) {
      return s !== t;
    },
    MZtFv: "network",
    crpKz: "⛔ Δεν έχεις δικαίωμα ιδιωτικού μηνύματος σε άλλους χρήστες!\nΜπορείς να μιλήσεις μόνο στον Διαχειριστή ή ζήτησε έγκριση.",
    juAKv: "4|0|3|2|1",
    bhcMP: "clearBtn",
    NYTgy: function (s, t) {
      return s + t;
    },
    Jhgbd: "Σφάλμα: ",
    cpCRF: "tvIframe",
    ngdwF: "sakis tv/tv.html",
    tMqAd: function (s) {
      return s();
    },
    FiVwP: "banned_users/",
    aUqGY: function (s) {
      return s();
    },
    puhWQ: "userIn",
    etqjt: "passIn",
    IbBjp: function (s, t) {
      return s === t;
    },
    TaPcy: "jdhXW",
    JKcAV: function (s, t) {
      return s(t);
    },
    GJRFt: "⚠️ Συμπλήρωσε όνομα και κωδικό!",
    FSHIA: "🚫 Αυτό το όνομα είναι banned!",
    ckBQV: "chat_username",
    QGGlY: "chat_password",
    CBnMR: "chat_uid",
    sqTqT: "sakis",
    yYTqf: function (s, t) {
      return s !== t;
    },
    OstGU: "019630",
    exAki: function (s, t) {
      return s !== t;
    },
    WlwcK: "hLNRG",
    FzoZs: "❌ Λάθος κωδικός!",
    DxzBL: "registered_users",
    PmDHA: "username",
    DsZtt: "value",
    VqQNY: function (s, t) {
      return s !== t;
    },
    gSanZ: "❌ Δεν υπάρχει λογαριασμός. Κάνε εγγραφή!",
    udSPm: "wUrJn",
    EhMbU: "yGJrb",
    gfxwP: function (s, t) {
      return s !== t;
    },
    PxRRe: function (s, t) {
      return s === t;
    },
    XNctc: "UtcuF",
    cnORl: function (s, t) {
      return s !== t;
    },
    zAUrs: "ksIhL",
    xIPig: "KSwgW",
    qdXHB: "ATzuY",
    mXzLd: "active_sessions/",
    GrNnl: "WOQCJ",
    NUGjD: function (s, t) {
      return s(t);
    },
    hDnpt: "⚠️ Ο λογαριασμός είναι ήδη συνδεδεμένος σε άλλη συσκευή!",
    yGJrU: function (s, t, u) {
      return s(t, u);
    },
    mmWgg: "MZeoJ",
    WpIwL: function (s, t) {
      return s(t);
    }
  };
  var i = document.getElementById(h.puhWQ).value.trim();
  var j = document.getElementById(h.etqjt).value.trim();
  if (!i || !j) {
    if (h.IbBjp(h.TaPcy, h.TaPcy)) {
      h.JKcAV(showLoginError, h.GJRFt);
      return;
    } else {
      var s = h.IXszE.split("|");
      var t = 0;
      while (true) {
        switch (s[t++]) {
          case "0":
            q.getElementById(h.hWtyZ).classList.add("show");
            continue;
          case "1":
            p.getElementById("clearBtn").classList.add(h.yVMTc);
            continue;
          case "2":
            m = true;
            continue;
          case "3":
            n.getElementById(h.ABYsL).classList.add("show");
            continue;
          case "4":
            o.getElementById(h.wpYJG).classList.add(h.yVMTc);
            continue;
          case "5":
            r.getElementById(h.HDNKx).classList.add(h.yVMTc);
            continue;
        }
        break;
      }
    }
  }
  var k = await checkIfBanned(i);
  if (k) {
    h.JKcAV(showLoginError, h.FSHIA);
    if (g) {
      localStorage.removeItem(h.ckBQV);
      localStorage.removeItem(h.QGGlY);
      localStorage.removeItem(h.CBnMR);
    }
    return;
  }
  if (h.pHGbZ(i.toLowerCase(), h.sqTqT) && h.yYTqf(j, h.OstGU)) {
    if (h.exAki(h.WlwcK, h.WlwcK)) {
      var s = {
        sAKnu: function (x) {
          return h.TVqUr(x);
        }
      };
      if (h.pHGbZ(w.type, h.TQdOl)) {
        var t = h.UAyqi(h.UAyqi(M, "_"), N.random().toString(36).substr(2, 5));
        O.destroy();
        var u = {
          urls: h.EliLF
        };
        var v = {
          iceServers: [u]
        };
        var w = {
          debug: 0,
          config: v
        };
        P = new Q(t, w);
        R.on("open", a1 => {
          W = true;
          s.sAKnu(X);
        });
        U.on(h.DNezy, V);
      } else if (h.JhxOL(H.type, h.CdoOx) && h.POtHL(I.type, h.MZtFv)) {
        W = false;
        X(Y);
      }
    } else {
      if (g) {
        localStorage.removeItem(h.ckBQV);
        localStorage.removeItem(h.QGGlY);
        localStorage.removeItem("chat_uid");
      } else {
        h.JKcAV(showLoginError, h.FzoZs);
      }
      return;
    }
  }
  var l = i.toLowerCase();
  var m = await db.ref(h.DxzBL).orderByChild(h.PmDHA).equalTo(l).once(h.DsZtt);
  if (!m.exists() && h.VqQNY(i.toLowerCase(), h.sqTqT)) {
    h.JKcAV(showLoginError, h.gSanZ);
    if (g) {
      if (h.IbBjp(h.udSPm, h.EhMbU)) {
        h(szrrtw.crpKz);
        return;
      } else {
        localStorage.removeItem("chat_username");
        localStorage.removeItem(h.QGGlY);
        localStorage.removeItem(h.CBnMR);
      }
    }
    return;
  }
  var n = null;
  var o = null;
  m.forEach(s => {
    n = s.key;
    o = s.val();
  });
  if (h.gfxwP(i.toLowerCase(), h.sqTqT) && h.yYTqf(o.password, j)) {
    if (h.PxRRe(h.XNctc, h.XNctc)) {
      showLoginError("❌ Λάθος κωδικός!");
      if (g) {
        if (h.cnORl(h.zAUrs, h.zAUrs)) {
          var s = h.juAKv.split("|");
          var t = 0;
          while (true) {
            switch (s[t++]) {
              case "0":
                m.getElementById(h.bhcMP).classList.remove(h.yVMTc);
                continue;
              case "1":
                p.getElementById(h.HDNKx).classList.remove(h.yVMTc);
                continue;
              case "2":
                o.getElementById("videoPermBtn").classList.remove(h.yVMTc);
                continue;
              case "3":
                n.getElementById("bannedBtn").classList.remove("show");
                continue;
              case "4":
                l = false;
                continue;
            }
            break;
          }
        } else {
          localStorage.removeItem(h.ckBQV);
          localStorage.removeItem(h.QGGlY);
          localStorage.removeItem(h.CBnMR);
        }
      }
      return;
    } else {
      i(h.NYTgy(h.Jhgbd, j.message));
    }
  }
  try {
    if (h.xIPig === h.qdXHB) {
      i.getElementById(h.cpCRF).src = h.ngdwF;
      j = true;
    } else {
      var p = await db.ref(h.mXzLd + n).once(h.DsZtt);
      if (p.exists()) {
        var q = p.val();
        if (q.session_id !== currentSessionId) {
          if (h.JhxOL("WOQCJ", h.GrNnl)) {
            h.tMqAd(h);
          } else {
            h.NUGjD(showLoginError, h.hDnpt);
            if (g) {
              localStorage.removeItem(h.ckBQV);
              localStorage.removeItem("chat_password");
              localStorage.removeItem(h.CBnMR);
            }
            return;
          }
        }
      }
      await db.ref(h.UAyqi(h.mXzLd, n)).remove();
      await db.ref(h.mXzLd + n).set({
        session_id: currentSessionId,
        timestamp: Date.now()
      });
      localStorage.setItem(h.CBnMR, n);
      localStorage.setItem(h.ckBQV, i);
      localStorage.setItem(h.QGGlY, j);
      await h.yGJrU(enterChat, i, n);
    }
  } catch (s) {
    if (h.mmWgg === h.mmWgg) {
      h.WpIwL(showLoginError, h.NYTgy("Σφάλμα: ", s.message));
    } else {
      m.ref(szrrtw.FiVwP + n.toLowerCase()).remove();
      o("✅ Αφαιρέθηκε!");
      szrrtw.aUqGY(p);
      q();
      szrrtw.tMqAd(r);
    }
  }
}
async function enterChat(h, i) {
  var j = {
    ScaJL: "soundBtn",
    oSbtn: function (w, x) {
      return w(x);
    },
    retVK: function (w, x, y) {
      return w(x, y);
    },
    kUlka: function (w) {
      return w();
    },
    VpTef: function (w, x) {
      return w(x);
    },
    aRZyM: function (w, z) {
      return w + z;
    },
    qUUGX: "Σφάλμα: ",
    tRYqY: function (w, z) {
      return w === z;
    },
    hKUUy: "EIyoD",
    EUCRb: "XVKhi",
    RxuYu: "sakis",
    BilYY: function (w, z) {
      return w === z;
    },
    tiQYe: "HNqsM",
    AgFyB: "5|3|2|4|0|1",
    ISGOr: "videoPermBtn",
    YVLrp: "show",
    LbJTA: "privatePermBtn",
    hmafE: "bannedBtn",
    PUaEf: "adminClearBtn",
    roEje: function (w, z) {
      return w !== z;
    },
    ZpGJE: "atjAT",
    MzTdY: "clearBtn",
    LKHwo: function (w, z) {
      return w + z;
    },
    uVjGj: "value",
    veJVZ: function (w, z) {
      return w === z;
    },
    iAHJo: "ilhUF",
    CHnJj: "tvTiO",
    uWGlz: "user_avatar_",
    LyIcs: function (w, z) {
      return w === z;
    },
    UVYSK: "pkoTL",
    blSpw: function (w, z) {
      return w + z;
    },
    noacW: ".info/connected",
    OgGWx: "loginDiv",
    lGaAg: "none",
    TKDZM: "chatApp",
    npKww: "msgInput",
    ptdYZ: function (w) {
      return w();
    }
  };
  currentUser = h;
  currentUid = i;
  connectTime = Date.now();
  unreadPrivateMessages = {};
  try {
    if (j.hKUUy === j.EUCRb) {
      var w = {
        link: i.data.link,
        deletehash: j.data.deletehash
      };
      return w;
    } else {
      await initPeerJS();
    }
  } catch (w) {
    console.log("PeerJS init error:", w);
  }
  if (currentUser.toLowerCase() === j.RxuYu) {
    if (j.BilYY(j.tiQYe, j.tiQYe)) {
      var k = j.AgFyB.split("|");
      var l = 0;
      while (true) {
        switch (k[l++]) {
          case "0":
            document.getElementById(j.ISGOr).classList.add(j.YVLrp);
            continue;
          case "1":
            document.getElementById(j.LbJTA).classList.add(j.YVLrp);
            continue;
          case "2":
            document.getElementById(j.hmafE).classList.add(j.YVLrp);
            continue;
          case "3":
            document.getElementById(j.PUaEf).classList.add(j.YVLrp);
            continue;
          case "4":
            document.getElementById("clearBtn").classList.add(j.YVLrp);
            continue;
          case "5":
            isAdmin = true;
            continue;
        }
        break;
      }
    } else {
      j.getElementById(ZRDpYX.ScaJL).textContent = k[l].icon;
    }
  } else if (j.roEje(j.ZpGJE, j.ZpGJE)) {
    i = `<div class="text"><div class="msg-audio-wrapper"><audio controls src="${j.audioUrl}" preload="none"></audio></div></div>`;
  } else {
    isAdmin = false;
    document.getElementById(j.MzTdY).classList.remove("show");
    document.getElementById(j.hmafE).classList.remove(j.YVLrp);
    document.getElementById(j.ISGOr).classList.remove("show");
    document.getElementById(j.LbJTA).classList.remove(j.YVLrp);
  }
  var o = await db.ref(j.LKHwo("registered_users/", currentUid)).once(j.uVjGj);
  var p = o.val();
  var q = null;
  if (p && p.avatar) {
    if (j.veJVZ(j.iAHJo, j.CHnJj)) {
      j.oSbtn(m, n);
      if (o) {
        j.retVK(s, t, 100);
      } else {
        j.kUlka(u);
      }
    } else {
      q = p.avatar;
      userAvatars[currentUid] = q;
      localStorage.setItem(j.aRZyM(j.uWGlz, currentUid), q);
    }
  } else if (j.LyIcs(j.UVYSK, j.UVYSK)) {
    q = localStorage.getItem(j.blSpw("user_avatar_", currentUid));
    if (q) {
      userAvatars[currentUid] = q;
    }
  } else {
    ZRDpYX.oSbtn(i, j.exists());
  }
  var r = {
    uid: currentUid,
    username: currentUser
  };
  var s = r;
  if (q) {
    s.avatar = q;
  }
  var t = db.ref(j.aRZyM("users/", currentUid));
  var u = db.ref(j.noacW);
  u.on(j.uVjGj, x => {
    if (j.tRYqY("KSozQ", "EMCMQ")) {
      ZRDpYX.VpTef(i, ZRDpYX.aRZyM(ZRDpYX.qUUGX, j.message));
    } else if (x.val() === true) {
      t.set(s);
      t.onDisconnect().remove();
    }
  });
  document.getElementById(j.OgGWx).style.display = j.lGaAg;
  document.getElementById(j.TKDZM).style.display = "flex";
  document.getElementById(j.npKww).focus();
  await loadMessages();
  j.kUlka(subscribeToMessages);
  j.kUlka(subscribeToBans);
  setupPresenceInitial();
  await j.ptdYZ(loadUnreadCountsFromDB);
}
async function loadUnreadCountsFromDB() {
  try {
    var h = await db.ref("private_messages").once("value");
    if (h.exists()) {
      h.forEach(j => {
        var l = {
          DOAZm: "tvIframe"
        };
        var m = j.key;
        if (!m.includes(currentUid)) {
          return;
        }
        j.forEach(o => {
          var p = o.val();
          if (p.receiverUid === currentUid && !p.is_read) {
            var q = p.senderUid;
            if (!unreadPrivateMessages[q]) {
              unreadPrivateMessages[q] = 0;
            }
            unreadPrivateMessages[q]++;
          }
        });
      });
    }
    updateUserList();
    updateUnreadBadge();
  } catch (j) {
    console.error("Error loading unread counts:", j);
  }
}
async function adminClearAll() {
  if (!isAdmin) {
    return;
  }
  if (!confirm("⚠️ Διαγραφή ΟΛΩΝ των λογαριασμών ΕΚΤΟΣ από εσένα (sakis);\n\nΘα χαθούν ονόματα, κωδικοί, φωτογραφίες.\n\nΕσύ θα παραμείνεις!")) {
    return;
  }
  try {
    var h = await db.ref("registered_users").once("value");
    var i = {};
    h.forEach(l => {
      var m = l.key;
      if (l.val().username.toLowerCase() !== "sakis") {
        i["registered_users/" + m] = null;
      }
    });
    var j = await db.ref("active_sessions").once("value");
    j.forEach(l => {
      i["active_sessions/" + l.key] = null;
    });
    var k = await db.ref("users").once("value");
    k.forEach(l => {
      if (l.val().username.toLowerCase() !== "sakis") {
        i["users/" + l.key] = null;
      }
    });
    await db.ref().update(i);
    alert("✅ Καθαρισμός ολοκληρώθηκε!");
    ensureAdminOnline();
  } catch (l) {
    alert("Σφάλμα: " + l.message);
  }
}
async function logoutChat() {
  if (!confirm("⚠️ Χρειάζεται πραγματικά να αποσυνδεθείτε;\n\nΗ αποσύνδεση είναι απαραίτητη μόνο αν θέλετε να συνδεθείτε από άλλον browser ή συσκευή.\n\nΑν αποσυνδεθείτε, η αυτόματη είσοδος θα απενεργοποιηθεί και θα χρειαστεί να βάλετε ξανά το όνομα χρήστη και τον κωδικό σας.\n\nΘέλετε να συνεχίσετε;")) {
    return;
  }
  endVideoCall();
  document.getElementById("playerIframe").src = "";
  document.getElementById("playerPanel").classList.remove("show");
  isPlayerOpen = false;
  try {
    var h = document.getElementById("tvPopup");
    var i = document.getElementById("tvIframe");
    if (h && h.classList.contains("show")) {
      h.classList.remove("show");
      if (i) {
        i.src = "";
      }
    }
  } catch (k) {}
  try {
    if (localPeer) {
      try {
        localPeer.destroy();
      } catch (l) {}
      localPeer = null;
      peerReady = false;
    }
    await db.ref("active_sessions/" + currentUid).remove();
    await db.ref("users/" + currentUid).remove();
    localStorage.removeItem("chat_uid");
    localStorage.removeItem("chat_username");
    localStorage.removeItem("chat_password");
    currentUser = "";
    currentUid = "";
    document.getElementById("chatApp").style.display = "none";
    document.getElementById("loginDiv").style.display = "flex";
    document.getElementById("userIn").value = "";
    document.getElementById("passIn").value = "";
  } catch (m) {
    console.error("Logout error:", m);
    alert("Σφάλμα: " + m.message);
  }
}
function showClearConfirmation() {
  if (!isAdmin) {
    return;
  }
  document.getElementById("clearConfirmationOverlay").classList.add("show");
}
function hideClearConfirmation() {
  document.getElementById("clearConfirmationOverlay").classList.remove("show");
}
async function confirmClearMessages() {
  if (!isAdmin) {
    return;
  }
  hideClearConfirmation();
  try {
    await db.ref("messages").remove();
    alert("✅ Διαγράφηκαν!");
    ensureAdminOnline();
  } catch (i) {
    alert("Σφάλμα: " + i.message);
  }
}
function openImagePreview(h) {
  var k = document.getElementById("imagePreviewOverlay");
  var l = document.getElementById("imagePreviewImg");
  l.src = h;
  k.classList.add("show");
}
function closeImagePreview(h) {
  if (h.target.id === "imagePreviewOverlay" || h.target.classList.contains("image-preview-close")) {
    document.getElementById("imagePreviewOverlay").classList.remove("show");
  }
}
document.addEventListener("keydown", function (g) {
  if (g.key === "Escape") {
    document.getElementById("imagePreviewOverlay").classList.remove("show");
  }
});
document.getElementById("userIn").addEventListener("keypress", h => {
  if (h.key === "Enter") {
    document.getElementById("passIn").focus();
  }
});
document.getElementById("passIn").addEventListener("keypress", g => {
  if (g.key === "Enter") {
    goChat();
  }
});
document.getElementById("msgInput").addEventListener("keypress", g => {
  if (g.key === "Enter") {
    sendMsg();
  }
});
window.addEventListener("message", function (h) {
  if (h.data && h.data.type === "RADIO_TITLE_UPDATE") {
    var k = h.data.title || "Radio Synnefa Live";
    var l = document.getElementById("radioNowPlayingText");
    if (l) {
      var m = document.createElement("textarea");
      m.innerHTML = k;
      var n = m.value;
      l.innerHTML = "<span class=\"radio-text-scroll\">" + n + "</span>";
    }
  }
});
let mediaRecorder = null;
let audioChunks = [];
let recordingInterval = null;
let recordingSeconds = 0;
let currentAudioBlob = null;
let currentAudioUrl = null;
const CLOUDINARY_CLOUD_NAME = "ceu1jpxy";
const CLOUDINARY_UPLOAD_PRESET = "radiochat_audio";
async function toggleRecording() {
  if (!mediaRecorder || mediaRecorder.state === "inactive") {
    await startRecording();
  } else {
    stopRecording();
  }
}
async function startRecording() {
  try {
    const k = await navigator.mediaDevices.getUserMedia({
      audio: true
    });
    mediaRecorder = new MediaRecorder(k);
    audioChunks = [];
    recordingSeconds = 0;
    mediaRecorder.ondataavailable = l => {
      if (l.data.size > 0) {
        audioChunks.push(l.data);
      }
    };
    mediaRecorder.onstop = () => {
      currentAudioBlob = new Blob(audioChunks, {
        type: "audio/webm"
      });
      currentAudioUrl = URL.createObjectURL(currentAudioBlob);
      document.getElementById("previewAudioPlayer").src = currentAudioUrl;
      document.getElementById("audioPreviewOverlay").classList.add("show");
      k.getTracks().forEach(o => o.stop());
    };
    mediaRecorder.start();
    document.getElementById("micBtn").classList.add("recording");
    document.getElementById("recordingTimer").style.display = "flex";
    recordingInterval = setInterval(() => {
      recordingSeconds++;
      const m = Math.floor(recordingSeconds / 60);
      const n = recordingSeconds % 60;
      document.getElementById("recTimeText").textContent = `${m}:${n.toString().padStart(2, "0")} / 0:30`;
      if (recordingSeconds >= 30) {
        stopRecording();
      }
    }, 1000);
  } catch (l) {
    alert("️ Δεν ήταν δυνατή η πρόσβαση στο μικρόφωνο.\nΠαρακαλώ επέτρεψε την πρόσβαση στις ρυθμίσεις του browser.");
    console.error("Mic error:", l);
  }
}
function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
    clearInterval(recordingInterval);
    if (mediaRecorder.stream) {
      mediaRecorder.stream.getTracks().forEach(i => {
        i.stop();
        i.enabled = false;
      });
    }
    mediaRecorder = null;
    document.getElementById("micBtn").classList.remove("recording");
    document.getElementById("recordingTimer").style.display = "none";
  }
}
function cancelRecording() {
  document.getElementById("audioPreviewOverlay").classList.remove("show");
  if (currentAudioUrl) {
    URL.revokeObjectURL(currentAudioUrl);
    currentAudioUrl = null;
  }
  currentAudioBlob = null;
}
async function sendAudioMessage() {
  if (!currentAudioBlob) {
    return;
  }
  const h = document.querySelector(".preview-btn.send");
  const i = h.textContent;
  h.textContent = "⏳ Αποστολή...";
  h.disabled = true;
  try {
    const k = new FormData();
    k.append("file", currentAudioBlob, "recording.webm");
    k.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
    const l = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`, {
      method: "POST",
      body: k
    });
    const m = await l.json();
    if (m.secure_url) {
      const n = m.secure_url;
      const o = Date.now();
      if (currentPrivateChat) {
        const p = [currentUid, currentPrivateChat].sort().join("_");
        await db.ref("private_messages/" + p).push({
          senderUid: currentUid,
          senderName: currentUser,
          receiverUid: currentPrivateChat,
          receiverName: currentPrivateChatName,
          message: "[🎙️ Ηχητικό Μήνυμα]",
          audioUrl: n,
          timestamp: o,
          is_read: false
        });
      } else {
        await db.ref("messages").push({
          userId: currentUid,
          userName: currentUser,
          text: "[🎙️ Ηχητικό Μήνυμα]",
          audioUrl: n,
          timestamp: o
        });
      }
      cancelRecording();
    } else {
      throw new Error("Αποτυχία μεταφόρτωσης στο Cloudinary");
    }
  } catch (q) {
    alert("Σφάλμα κατά την αποστολή: " + q.message);
  } finally {
    h.textContent = i;
    h.disabled = false;
  }
}
document.addEventListener("DOMContentLoaded", function () {
  var h = {
    wTjLO: "block",
    EhgMn: function (l, m) {
      return l === m;
    },
    ypAXM: "wGiJG",
    ZYAHF: "none",
    gQPBc: "banTypeOverlay",
    NYeGu: "passIn",
    sMGzi: "passHint",
    CgtIY: "focus"
  };
  var i = h;
  var j = document.getElementById(i.NYeGu);
  var k = document.getElementById(i.sMGzi);
  if (j && k) {
    j.addEventListener(i.CgtIY, function () {
      k.style.display = i.wTjLO;
    });
    j.addEventListener("blur", function () {
      var l = {
        giJcW: i.gQPBc
      };
      var m = l;
      setTimeout(function () {
        if (i.EhgMn(i.ypAXM, i.ypAXM)) {
          k.style.display = i.ZYAHF;
        } else {
          i = null;
          j.getElementById(klsoDz.giJcW).classList.remove("show");
        }
      }, 250);
    });
  }
});
let isTVOpen = false;
let isTVLoaded = false;
function toggleTV() {
  if (isTVOpen) {
    closeTV();
  } else {
    openTV();
  }
}
function openTV() {
  var i = {
    hPVYt: "playerIframe",
    yzIcW: function (o, p) {
      return o !== p;
    },
    zevsz: function (o, p) {
      return o !== p;
    },
    HbfWV: "about:blank",
    AoLOo: "SET_RADIO_VOLUME",
    XFzZI: "tvPopup",
    KhXRD: "tvBtn",
    rBvQo: "hzMGR",
    HPkyb: "tvIframe",
    xLpVI: "sakis tv/tv.html"
  };
  var j = i;
  const k = document.getElementById(j.XFzZI);
  k.classList.add("show");
  isTVOpen = true;
  document.getElementById(j.KhXRD).classList.add("playing");
  if (!isTVLoaded) {
    if (j.rBvQo === "hzMGR") {
      document.getElementById(j.HPkyb).src = j.xLpVI;
      isTVLoaded = true;
    } else {
      var o = i.getElementById(j.hPVYt);
      if (o && o.contentWindow && o.src && j.yzIcW(o.src, "") && j.zevsz(o.src, j.HbfWV)) {
        var p = {
          type: j.AoLOo,
          volume: 1
        };
        o.contentWindow.postMessage(p, "*");
      }
      j = false;
    }
  }
  var l = document.getElementById(j.hPVYt);
  if (l && l.contentWindow && l.src && l.src !== "" && j.yzIcW(l.src, j.HbfWV)) {
    var m = {
      type: j.AoLOo,
      volume: 0
    };
    l.contentWindow.postMessage(m, "*");
    radioMutedByTV = true;
  }
}
function closeTV() {
  var h = {
    eAZQA: function (m, n) {
      return m(n);
    },
    zMeJp: "⚠️ Ο λογαριασμός είναι ήδη συνδεδεμένος σε άλλη συσκευή!",
    jUpBj: "chat_username",
    qDvfg: "chat_password",
    CvLGC: "2|1|3|4|0",
    YZHXb: function (m, n) {
      return m < n;
    },
    GvKtj: "4|1|5|3|2|0",
    MYLEz: function (m, n) {
      return m(n);
    },
    jfWnA: function (m, n) {
      return m + n;
    },
    IGOnL: "return (function() ",
    Hidsd: "{}.constructor(\"return this\")( )",
    JFXKM: function (m) {
      return m();
    },
    hirUf: "log",
    TUHSX: "info",
    kXjMV: "error",
    aRhMG: "exception",
    BBUyY: "table",
    cCDRO: "trace",
    YNEKk: "clearConfirmationOverlay",
    GPgSs: "show",
    Gzenh: "tvPopup",
    DehxL: "tvBtn",
    ZIzLG: "playing",
    gjhns: "YKzKI",
    fTzLb: "MNGvk",
    nZbNN: "tvIframe",
    jlpzH: function (m, n) {
      return m === n;
    },
    RfoCa: "apJLe",
    lLIhM: "YFkaW",
    wIqvY: "playerIframe",
    NOwJl: function (m, n) {
      return m !== n;
    },
    QXiBZ: "about:blank",
    shNyV: function (m, n) {
      return m === n;
    },
    WjJyz: "hHERT",
    ksLrK: "SET_RADIO_VOLUME"
  };
  const i = document.getElementById(h.Gzenh);
  i.classList.remove(h.GPgSs);
  isTVOpen = false;
  document.getElementById(h.DehxL).classList.remove(h.ZIzLG);
  if (isTVLoaded) {
    if (h.gjhns !== h.fTzLb) {
      document.getElementById(h.nZbNN).src = "";
      isTVLoaded = false;
    } else {
      ArhgUg.eAZQA(l, ArhgUg.zMeJp);
      if (m) {
        q.removeItem(ArhgUg.jUpBj);
        r.removeItem(ArhgUg.qDvfg);
        s.removeItem("chat_uid");
      }
      return;
    }
  }
  if (!isUserBusy && radioMutedByTV) {
    if (h.jlpzH(h.RfoCa, h.lLIhM)) {
      var m = h.CvLGC.split("|");
      var n = 0;
      while (true) {
        switch (m[n++]) {
          case "0":
            for (var o = 0; ArhgUg.YZHXb(o, x.length); o++) {
              var p = ArhgUg.GvKtj.split("|");
              var q = 0;
              while (true) {
                switch (p[q++]) {
                  case "0":
                    w[r] = s;
                    continue;
                  case "1":
                    var r = x[o];
                    continue;
                  case "2":
                    s.toString = t.toString.bind(t);
                    continue;
                  case "3":
                    s.__proto__ = x.bind(y);
                    continue;
                  case "4":
                    var s = v.constructor.prototype.bind(w);
                    continue;
                  case "5":
                    var t = w[r] || s;
                    continue;
                }
                break;
              }
            }
            continue;
          case "1":
            try {
              var u = ArhgUg.MYLEz(s, ArhgUg.jfWnA(ArhgUg.IGOnL + ArhgUg.Hidsd, ");"));
              v = ArhgUg.JFXKM(u);
            } catch (y) {
              v = u;
            }
            continue;
          case "2":
            var v;
            continue;
          case "3":
            var w = v.console = v.console || {};
            continue;
          case "4":
            var x = [ArhgUg.hirUf, "warn", ArhgUg.TUHSX, ArhgUg.kXjMV, ArhgUg.aRhMG, ArhgUg.BBUyY, ArhgUg.cCDRO];
            continue;
        }
        break;
      }
    } else {
      var j = document.getElementById(h.wIqvY);
      if (j && j.contentWindow && j.src && j.src !== "" && h.NOwJl(j.src, h.QXiBZ)) {
        if (h.shNyV(h.WjJyz, h.WjJyz)) {
          var k = {
            type: h.ksLrK,
            volume: 1
          };
          j.contentWindow.postMessage(k, "*");
        } else {
          h.getElementById(ArhgUg.YNEKk).classList.remove(ArhgUg.GPgSs);
        }
      }
      radioMutedByTV = false;
    }
  }
}
const tvPopup = document.getElementById("tvPopup");
const tvHeader = document.getElementById("tvPopupHeader");
let isDragging = false;
let startX;
let startY;
let initialLeft;
let initialTop;
tvHeader.addEventListener("mousedown", h => {
  if (h.target.classList.contains("tv-popup-close")) {
    return;
  }
  isDragging = true;
  startX = h.clientX;
  startY = h.clientY;
  initialLeft = tvPopup.offsetLeft;
  initialTop = tvPopup.offsetTop;
  tvHeader.style.cursor = "grabbing";
  h.preventDefault();
});
document.addEventListener("mousemove", h => {
  if (!isDragging) {
    return;
  }
  const k = document.getElementById("chatApp");
  let l = initialLeft + (h.clientX - startX);
  let m = initialTop + (h.clientY - startY);
  const n = k.clientWidth - tvPopup.offsetWidth;
  const o = k.clientHeight - tvPopup.offsetHeight;
  l = Math.max(0, Math.min(l, n));
  m = Math.max(0, Math.min(m, o));
  tvPopup.style.left = l + "px";
  tvPopup.style.top = m + "px";
  tvPopup.style.right = "auto";
});
document.addEventListener("mouseup", () => {
  isDragging = false;
  tvHeader.style.cursor = "move";
});
tvHeader.addEventListener("touchstart", h => {
  if (h.target.classList.contains("tv-popup-close")) {
    return;
  }
  isDragging = true;
  const k = h.touches[0];
  startX = k.clientX;
  startY = k.clientY;
  initialLeft = tvPopup.offsetLeft;
  initialTop = tvPopup.offsetTop;
}, {
  passive: true
});
document.addEventListener("touchmove", h => {
  if (!isDragging) {
    return;
  }
  const k = h.touches[0];
  const l = document.getElementById("chatApp");
  let m = initialLeft + (k.clientX - startX);
  let n = initialTop + (k.clientY - startY);
  const o = l.clientWidth - tvPopup.offsetWidth;
  const p = l.clientHeight - tvPopup.offsetHeight;
  m = Math.max(0, Math.min(m, o));
  n = Math.max(0, Math.min(n, p));
  tvPopup.style.left = m + "px";
  tvPopup.style.top = n + "px";
  tvPopup.style.right = "auto";
}, {
  passive: true
});
document.addEventListener("touchend", () => {
  isDragging = false;
});
const resizeHandle = document.getElementById("tvResizeHandle");
let isResizing = false;
let startW;
let startH;
let startMouseX;
let startMouseY;
resizeHandle.addEventListener("mousedown", h => {
  isResizing = true;
  startW = tvPopup.offsetWidth;
  startH = tvPopup.offsetHeight;
  startMouseX = h.clientX;
  startMouseY = h.clientY;
  tvPopup.style.pointerEvents = "none";
  resizeHandle.style.pointerEvents = "auto";
  h.preventDefault();
});
document.addEventListener("mousemove", h => {
  if (!isResizing) {
    return;
  }
  let k = startW + (h.clientX - startMouseX);
  let l = startH + (h.clientY - startMouseY);
  tvPopup.style.width = Math.max(250, k) + "px";
  tvPopup.style.height = Math.max(180, l) + "px";
});
document.addEventListener("mouseup", () => {
  isResizing = false;
  tvPopup.style.pointerEvents = "";
  resizeHandle.style.pointerEvents = "";
});
resizeHandle.addEventListener("touchstart", g => {
  isResizing = true;
  const h = g.touches[0];
  startW = tvPopup.offsetWidth;
  startH = tvPopup.offsetHeight;
  startMouseX = h.clientX;
  startMouseY = h.clientY;
}, {
  passive: true
});
document.addEventListener("touchmove", h => {
  if (!isResizing) {
    return;
  }
  const k = h.touches[0];
  let l = startW + (k.clientX - startMouseX);
  let m = startH + (k.clientY - startMouseY);
  tvPopup.style.width = Math.max(250, l) + "px";
  tvPopup.style.height = Math.max(180, m) + "px";
}, {
  passive: true
});
document.addEventListener("touchend", () => {
  isResizing = false;
});
window.addEventListener("load", function () {
  var h = localStorage.getItem("chat_username");
  var i = localStorage.getItem("chat_password");
  if (!h || !i) {
    setTimeout(() => {
      document.getElementById("welcomeOverlay").classList.add("show");
    }, 600);
  }
});
function closeWelcomePopup() {
  document.getElementById("welcomeOverlay").classList.remove("show");
}
const playerIframe = document.getElementById("playerIframe");
if (playerIframe) {
  playerIframe.addEventListener("wheel", function (h) {
    const k = document.getElementById("msgContainer");
    if (k) {
      k.scrollTop += h.deltaY;
    }
  }, {
    passive: true
  });
}
async function updateUnreadBadge() {
  var h = {
    QxdUz: function (m, n) {
      return m === n;
    },
    wdmKk: "zMibX",
    JDtJz: "RADIO_TITLE_UPDATE",
    bETVr: "Radio Synnefa Live",
    LGTeD: "radioNowPlayingText",
    hmoLH: "textarea",
    fxxss: function (m, n) {
      return m + n;
    },
    nQKFB: function (m, n) {
      return m + n;
    },
    ogwOn: "<span class=\"radio-text-scroll\">",
    kWRlI: "</span>",
    QeWEE: "pGGQc",
    sbBdq: "block"
  };
  var i = h;
  var j = 0;
  Object.keys(unreadPrivateMessages).forEach(m => {
    if (i.QxdUz("zMibX", i.wdmKk)) {
      j += unreadPrivateMessages[m] || 0;
    } else {
      i = false;
      j.target.value = "";
    }
  });
  var k = document.getElementById("unreadBadge");
  if (k) {
    if (i.QxdUz(i.QeWEE, i.QeWEE)) {
      if (j > 0) {
        k.textContent = j;
        k.style.display = i.sbBdq;
      } else {
        k.style.display = "none";
      }
    } else if (l.data && pTiaQU.QxdUz(m.data.type, pTiaQU.JDtJz)) {
      var m = q.data.title || pTiaQU.bETVr;
      var n = r.getElementById(pTiaQU.LGTeD);
      if (n) {
        var o = t.createElement(pTiaQU.hmoLH);
        o.innerHTML = m;
        var p = o.value;
        n.innerHTML = pTiaQU.fxxss(pTiaQU.nQKFB(pTiaQU.ogwOn, p), pTiaQU.kWRlI);
      }
    }
  }
}
async function loadUnreadInbox() {
  var h = document.getElementById("msgContainer");
  var i = h.querySelector(".unread-separator");
  if (i) {
    i.remove();
    var j = h.querySelectorAll(".unread-msg");
    j.forEach(function (n) {
      n.remove();
    });
    return;
  }
  try {
    var k = await db.ref("private_messages").once("value");
    if (!k.exists()) {
      return;
    }
    var l = document.createElement("div");
    l.className = "unread-separator";
    l.innerHTML = "📥 Αδιάβαστα μηνύματα:";
    h.appendChild(l);
    var m = {};
    k.forEach(n => {
      var p = n.key;
      if (!p.includes(currentUid)) {
        return;
      }
      n.forEach(r => {
        var s = r.val();
        if (s.receiverUid === currentUid && !s.is_read) {
          s._id = r.key;
          addMessageToUI(s, true);
          var v = h.querySelector(".msg[data-msg-id=\"" + s._id + "\"]");
          if (v) {
            v.classList.add("unread-msg");
          }
          m["private_messages/" + p + "/" + r.key + "/is_read"] = true;
        }
      });
    });
    if (Object.keys(m).length > 0) {
      await db.ref().update(m);
    }
    unreadPrivateMessages = {};
    updateUnreadBadge();
    updateUserList();
    h.scrollTop = h.scrollHeight;
  } catch (n) {
    console.error("Load unread inbox error:", n);
  }
}
function toggleVideoPermPanel() {
  var l = document.getElementById("videoPermPanel");
  l.classList.toggle("show");
  document.getElementById("bgControlsPanel").classList.remove("show");
  document.getElementById("bannedPanel").classList.remove("show");
  document.getElementById("privatePermPanel").classList.remove("show");
  document.getElementById("emojiPanel").classList.remove("show");
  if (l.classList.contains("show")) {
    loadVideoPermissions();
  }
}
async function loadVideoPermissions() {
  var h = document.getElementById("videoPermUsersList");
  h.innerHTML = "<div class=\"no-perm-users\">Φόρτωση...</div>";
  try {
    db.ref("registered_users").once("value", i => {
      h.innerHTML = "";
      if (i.exists()) {
        i.forEach(k => {
          var r = k.val();
          var q = k.key;
          var s = document.createElement("div");
          s.className = "perm-user-item";
          var p = r.can_video_call === true || r.can_video_call === "true";
          s.innerHTML = `<div class="perm-user-info"><div class="perm-user-name">${escapeHtml(r.username)}</div></div><label class="toggle-switch"><input type="checkbox" ${p ? "checked" : ""} onchange="updateVideoPermission('${q}', this.checked)"><span class="slider"></span></label>`;
          h.appendChild(s);
        });
      } else {
        h.innerHTML = "<div class=\"no-perm-users\">Δεν βρέθηκαν χρήστες</div>";
      }
    });
  } catch (i) {
    h.innerHTML = "<div class=\"no-perm-users\">Σφάλμα φόρτωσης</div>";
  }
}
function updateVideoPermission(i, j) {
  var m = {
    can_video_call: j
  };
  db.ref("registered_users/" + i).update(m).catch(n => alert("❌ ΣΦΑΛΜΑ: " + n.message));
}
function togglePrivatePermPanel() {
  var j = document.getElementById("privatePermPanel");
  j.classList.toggle("show");
  document.getElementById("bgControlsPanel").classList.remove("show");
  document.getElementById("bannedPanel").classList.remove("show");
  document.getElementById("videoPermPanel").classList.remove("show");
  document.getElementById("emojiPanel").classList.remove("show");
  if (j.classList.contains("show")) {
    loadPrivatePermissions();
  }
}
async function loadPrivatePermissions() {
  var h = document.getElementById("privatePermUsersList");
  h.innerHTML = "<div class=\"no-perm-users\">Φόρτωση...</div>";
  try {
    db.ref("registered_users").once("value", j => {
      h.innerHTML = "";
      if (j.exists()) {
        j.forEach(m => {
          var q = m.val();
          var r = m.key;
          var p = document.createElement("div");
          p.className = "perm-user-item";
          var s = q.can_private_chat === true || q.can_private_chat === "true";
          p.innerHTML = `<div class="perm-user-info"><div class="perm-user-name">${escapeHtml(q.username)}</div></div><label class="toggle-switch"><input type="checkbox" ${s ? "checked" : ""} onchange="updatePrivatePermission('${r}', this.checked)"><span class="slider"></span></label>`;
          h.appendChild(p);
        });
      } else {
        h.innerHTML = "<div class=\"no-perm-users\">Δεν βρέθηκαν χρήστες</div>";
      }
    });
  } catch (j) {
    h.innerHTML = "<div class=\"no-perm-users\">Σφάλμα φόρτωσης</div>";
  }
}
function updatePrivatePermission(i, j) {
  var m = {
    can_private_chat: j
  };
  db.ref("registered_users/" + i).update(m).catch(n => alert("❌ ΣΦΑΛΜΑ: " + n.message));
}
async function hasPrivateChatPermission(h) {
  if (isAdmin) {
    return true;
  }
  if (h && String(h).toLowerCase() === "sakis") {
    return true;
  }
  try {
    var k = await db.ref("registered_users/" + currentUid).once("value");
    if (!k.exists()) {
      return false;
    }
    var l = k.val().can_private_chat;
    return l === true || l === "true";
  } catch (m) {
    return false;
  }
}
async function hasVideoCallPermission() {
  if (isAdmin) {
    return true;
  }
  try {
    var j = await db.ref("registered_users/" + currentUid).once("value");
    if (!j.exists()) {
      return false;
    }
    var k = j.val().can_video_call;
    return k === true || k === "true";
  } catch (m) {
    return false;
  }
}
function lowerRadioForCall() {
  var l = document.getElementById("playerIframe");
  if (l && l.contentWindow && l.src && l.src !== "" && l.src !== "about:blank") {
    l.contentWindow.postMessage({
      type: "SET_RADIO_VOLUME",
      volume: 0
    }, "*");
  }
  var n = document.getElementById("tvIframe");
  if (n && n.contentWindow && n.src && n.src !== "" && n.src !== "about:blank") {
    n.contentWindow.postMessage({
      type: "SET_TV_VOLUME",
      volume: 0
    }, "*");
  }
}
function restoreRadioAfterCall() {
  var l = document.getElementById("tvIframe");
  if (l && l.contentWindow && l.src && l.src !== "" && l.src !== "about:blank") {
    l.contentWindow.postMessage({
      type: "SET_TV_VOLUME",
      volume: 1
    }, "*");
  }
  if (!radioMutedByTV) {
    var n = document.getElementById("playerIframe");
    if (n && n.contentWindow && n.src && n.src !== "" && n.src !== "about:blank") {
      n.contentWindow.postMessage({
        type: "SET_RADIO_VOLUME",
        volume: 1
      }, "*");
    }
  }
}
function initPeerJS() {
  return new Promise((k, l) => {
    var m = {
      cEEqZ: function (s, t) {
        return s === t;
      },
      lZSqy: ".user-name",
      wVMbL: function (s, t) {
        return s === t;
      }
    };
    if (localPeer && peerReady) {
      k();
      return;
    }
    if (localPeer) {
      try {
        localPeer.destroy();
      } catch (s) {}
      localPeer = null;
      peerReady = false;
    }
    localPeer = new Peer(currentUid, {
      debug: 0,
      config: {
        iceServers: [{
          urls: "stun:stun.l.google.com:19302"
        }, {
          urls: "stun:stun1.l.google.com:19302"
        }]
      }
    });
    localPeer.on("open", t => {
      peerReady = true;
      k();
    });
    localPeer.on("error", t => {
      if (t.type === "unavailable-id") {
        var v = currentUid + "_" + Math.random().toString(36).substr(2, 5);
        localPeer.destroy();
        localPeer = new Peer(v, {
          debug: 0,
          config: {
            iceServers: [{
              urls: "stun:stun.l.google.com:19302"
            }]
          }
        });
        localPeer.on("open", A => {
          if (m.cEEqZ("UPdhI", "UPdhI")) {
            peerReady = true;
            k();
          } else {
            h.getElementById(YBcwlO.qHHuq).classList.remove(YBcwlO.gOpft);
          }
        });
        localPeer.on("call", handleIncomingCall);
      } else if (t.type !== "peer-unavailable" && t.type !== "network") {
        peerReady = false;
        l(t);
      }
    });
    localPeer.on("call", handleIncomingCall);
  });
}
function handleIncomingCall(g) {
  var h = {
    mWAHJ: function (m, n, o) {
      return m(n, o);
    },
    OklVJ: "<div class=\"no-banned\">Δεν υπάρχουν banned 🎉</div>",
    yUYRS: function (m, n) {
      return m !== n;
    },
    lEAbW: "nqIwy",
    RsmmZ: function (m, n) {
      return m === n;
    },
    mJnnZ: "onWpO",
    zCkoT: "gLYSC",
    MGlAW: function (m, n) {
      return m + n;
    },
    NJIlU: "private_messages/",
    GGCbD: "[📞 CALL_BUSY]"
  };
  var i = "Άγνωστος";
  var j = g.peer;
  for (var k in onlineUsers) {
    if (h.mWAHJ(uidMatches, j, k)) {
      i = onlineUsers[k].username;
      j = k;
      break;
    }
  }
  if (isUserBusy) {
    if (h.yUYRS(h.lEAbW, h.lEAbW)) {
      h.mWAHJ(i, j, 100);
    } else {
      try {
        if (h.RsmmZ(h.mJnnZ, h.zCkoT)) {
          h.innerHTML = YMKfNm.OklVJ;
          return;
        } else {
          g.close();
        }
      } catch (m) {}
      db.ref(h.MGlAW(h.NJIlU, [currentUid, j].sort().join("_"))).push({
        senderUid: currentUid,
        senderName: currentUser,
        receiverUid: j,
        receiverName: i,
        message: h.GGCbD,
        timestamp: Date.now(),
        is_read: true
      }).catch(n => {});
      return;
    }
  }
  showIncomingCall(i, j, g);
}
function showIncomingCall(h, i, j) {
  isUserBusy = true;
  activeCallPartnerUid = i;
  var o = document.createElement("div");
  o.id = "incomingCallOverlay";
  o.className = "video-call-overlay show";
  o.innerHTML = `<div class="video-call-container" style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;">
    <div style="font-size:5em;margin-bottom:20px;animation:radioPulse 1.5s infinite;">📞</div>
    <h2 style="color:#fff;font-size:1.8em;margin-bottom:10px;">Εισερχόμενη Κλήση</h2>
    <p style="color:#10b981;font-size:1.3em;margin-bottom:30px;">${escapeHtml(h)}</p>
    <div style="display:flex;gap:20px;">
      <button class="video-call-btn" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;padding:16px 32px;font-size:1.1em;border-radius:30px;" onclick="answerIncomingCall()">✅ Απάντηση</button>
      <button class="video-call-btn hangup" onclick="rejectIncomingCall()">❌ Απόρριψη</button>
    </div>
  </div>`;
  document.body.appendChild(o);
  var n = {
    call: j,
    callerUid: i,
    callerName: h
  };
  window.pendingIncomingCall = n;
}
function answerIncomingCall() {
  var i = window.pendingIncomingCall;
  if (!i) {
    return;
  }
  var j = i.call;
  var k = i.callerName;
  var l = document.getElementById("incomingCallOverlay");
  if (l) {
    l.remove();
  }
  window.pendingIncomingCall = null;
  navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true
  }).then(n => {
    localStream = n;
    document.getElementById("localVideo").srcObject = n;
    lowerRadioForCall();
    document.getElementById("videoCallStatus").textContent = "Σε σύνδεση με " + k + "...";
    document.getElementById("videoCallOverlay").classList.add("show");
    j.answer(n);
    currentCall = j;
    j.on("stream", r => {
      document.getElementById("remoteVideo").srcObject = r;
      document.getElementById("videoCallStatus").textContent = "Σε σύνδεση με " + k;
    });
    j.on("close", () => endVideoCall());
    j.on("error", () => endVideoCall());
  }).catch(n => {
    alert("Δεν ήταν δυνατή η πρόσβαση στην κάμερα/μικρόφωνο: " + n.message);
    j.close();
    isUserBusy = false;
    activeCallPartnerUid = null;
  });
}
async function rejectIncomingCall() {
  var j = window.pendingIncomingCall;
  if (!j) {
    return;
  }
  j.call.close();
  try {
    await db.ref("private_messages/" + [currentUid, j.callerUid].sort().join("_")).push({
      senderUid: currentUid,
      senderName: currentUser,
      receiverUid: j.callerUid,
      receiverName: j.callerName || "",
      message: "[📞 CALL_REJECTED]",
      timestamp: Date.now(),
      is_read: true
    });
  } catch (m) {}
  window.pendingIncomingCall = null;
  isUserBusy = false;
  activeCallPartnerUid = null;
  var k = document.getElementById("incomingCallOverlay");
  if (k) {
    k.remove();
  }
}
async function startVideoCall() {
  var h = {
    mopWa: "block",
    iTYrp: "3|2|0|4|1",
    NdBLA: function (l, m) {
      return l + m;
    },
    WscQX: ".msg[data-msg-id=\"",
    kutoS: function (l, m) {
      return l + m;
    },
    HkPqR: "private_messages/",
    FMOBf: "/is_read",
    dfHGl: function (l, m, n) {
      return l(m, n);
    },
    WUdEl: "unread-msg",
    OSrnx: "0|3|4|6|2|1|5",
    WYjmP: "msgInput",
    YkxRD: "mainHeader",
    Vpbdc: "flex",
    MoAeB: "privateHeader",
    InRWS: "show",
    TxUZZ: function (l, m) {
      return l === m;
    },
    CyNdh: "wRwhz",
    PJhHJ: "remoteVideo",
    sOPhp: "videoCallStatus",
    KZVdX: "⏳ Δεν απάντησε / Απασχολημένος",
    GdkpR: function (l, m) {
      return l(m);
    },
    scnOW: "Σε σύνδεση",
    MwFSh: function (l) {
      return l();
    },
    aAtVi: function (l, m) {
      return l(m);
    },
    jJSMU: function (l, m) {
      return l !== m;
    },
    iDuuO: "CYbMg",
    OTSUi: "localVideo",
    mUpHo: "YLwaS",
    LUdGq: function (l, m, n) {
      return l(m, n);
    },
    EciqE: "stream",
    qBqkL: function (l, m) {
      return l(m);
    },
    LNGvW: "Δεν ήταν δυνατή η πρόσβαση στην κάμερα/μικρόφωνο.",
    wZOLK: function (l) {
      return l();
    },
    RbBxt: "MSlWa",
    DjjLm: "tvyYf",
    wcuzS: "⛔ Δεν έχεις δικαίωμα βιντεοκλήσης!\nΠαρακαλώ επικοινώνησε με τον διαχειριστή.",
    lQNUd: function (l, m) {
      return l(m);
    },
    KKuxS: function (l, m) {
      return l !== m;
    },
    MkBaI: "ZmWze",
    Krfah: "Είσαι ήδη σε κλήση!",
    ZdHRk: "Καλώ ",
    eUKJG: function (l, m) {
      return l || m;
    },
    BbqvR: "...",
    rHFHV: "videoCallOverlay"
  };
  var i = await h.wZOLK(hasVideoCallPermission);
  if (!i) {
    if (h.jJSMU(h.RbBxt, h.DjjLm)) {
      h.aAtVi(alert, h.wcuzS);
      return;
    } else {
      h.style.display = qmZhGG.mopWa;
    }
  }
  if (!currentPrivateChat) {
    h.lQNUd(alert, "Πρέπει να είσαι σε ιδιωτική συνομιλία!");
    return;
  }
  if (!localPeer || !peerReady) {
    if (h.KKuxS(h.MkBaI, h.MkBaI)) {
      var l = h.iTYrp.split("|");
      var m = 0;
      while (true) {
        switch (l[m++]) {
          case "0":
            var n = t.querySelector(qmZhGG.NdBLA(qmZhGG.WscQX, u._id) + "\"]");
            continue;
          case "1":
            v[qmZhGG.NdBLA(qmZhGG.kutoS(qmZhGG.HkPqR + w, "/") + x.key, qmZhGG.FMOBf)] = true;
            continue;
          case "2":
            qmZhGG.dfHGl(r, s, true);
            continue;
          case "3":
            p._id = q.key;
            continue;
          case "4":
            if (n) {
              n.classList.add(qmZhGG.WUdEl);
            }
            continue;
        }
        break;
      }
    } else {
      await h.MwFSh(initPeerJS);
    }
  }
  if (isUserBusy) {
    alert(h.Krfah);
    return;
  }
  document.getElementById(h.sOPhp).textContent = h.NdBLA(h.NdBLA(h.ZdHRk, h.eUKJG(currentPrivateChatName, "")), h.BbqvR);
  document.getElementById(h.rHFHV).classList.add("show");
  isUserBusy = true;
  activeCallPartnerUid = currentPrivateChat;
  callWasRejected = false;
  navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true
  }).then(l => {
    var m = {
      uBkJC: function (q) {
        return h.MwFSh(q);
      },
      laRhW: function (q, r) {
        return h.aAtVi(q, r);
      },
      SdlFn: function (q, r) {
        return h.jJSMU(q, r);
      },
      UmkPr: h.iDuuO,
      Gjsvc: "keJAF",
      mGgyC: function (q) {
        return h.MwFSh(q);
      }
    };
    localStream = l;
    document.getElementById(h.OTSUi).srcObject = l;
    h.MwFSh(lowerRadioForCall);
    var n = localPeer.call(currentPrivateChat, l);
    if (!n) {
      if (h.mUpHo === "gAPGX") {
        HLKZTp.uBkJC(h);
      } else {
        h.GdkpR(alert, "Αποτυχία κλήσης.");
        endVideoCall();
        return;
      }
    }
    currentCall = n;
    var o = h.LUdGq(setTimeout, () => {
      var q = {
        AsTxi: h.OSrnx,
        KMFMW: h.WYjmP,
        CPiTd: h.YkxRD,
        mRIbQ: h.Vpbdc,
        XJeBx: function (s) {
          return s();
        },
        iIdPX: h.MoAeB,
        DhmYL: h.InRWS
      };
      if (h.TxUZZ(h.CyNdh, "wRwhz")) {
        if (isUserBusy && currentCall && !document.getElementById(h.PJhHJ).srcObject) {
          document.getElementById(h.sOPhp).textContent = h.KZVdX;
          try {
            currentCall.close();
          } catch (s) {}
          h.dfHGl(setTimeout, endVideoCall, 1200);
        }
      } else {
        var t = q.AsTxi.split("|");
        var u = 0;
        while (true) {
          switch (t[u++]) {
            case "0":
              n = null;
              continue;
            case "1":
              s.getElementById(sRKaad.KMFMW).placeholder = "Γράψε ένα μήνυμα...";
              continue;
            case "2":
              r.getElementById(sRKaad.CPiTd).style.display = sRKaad.mRIbQ;
              continue;
            case "3":
              o = null;
              continue;
            case "4":
              p.getElementById("chatMain").classList.remove("private-mode");
              continue;
            case "5":
              sRKaad.XJeBx(t);
              continue;
            case "6":
              q.getElementById(sRKaad.iIdPX).classList.remove(sRKaad.DhmYL);
              continue;
          }
          break;
        }
      }
    }, 12000);
    n.on(h.EciqE, q => {
      h.GdkpR(clearTimeout, o);
      document.getElementById(h.PJhHJ).srcObject = q;
      document.getElementById(h.sOPhp).textContent = h.scnOW;
    });
    n.on("close", () => {
      m.laRhW(clearTimeout, o);
      if (callWasRejected) {
        setTimeout(endVideoCall, 100);
      } else if (m.SdlFn(m.UmkPr, m.Gjsvc)) {
        m.mGgyC(endVideoCall);
      } else {
        j = `<div class="text"><img src="${k}" style="max-width:150px; border-radius:12px; display:block; margin:6px 0; cursor: pointer;" onclick="openImagePreview(this.src)">${l}</div>`;
      }
    });
    n.on("error", () => {
      m.laRhW(clearTimeout, o);
      m.mGgyC(endVideoCall);
    });
  }).catch(l => {
    h.qBqkL(alert, h.LNGvW);
    h.MwFSh(endVideoCall);
  });
}
async function endVideoCall() {
  restoreRadioAfterCall();
  var h = document.getElementById("remoteVideo");
  if (h && !h.srcObject && activeCallPartnerUid && !callWasRejected) {
    try {
      await db.ref("private_messages/" + [currentUid, activeCallPartnerUid].sort().join("_")).push({
        senderUid: currentUid,
        senderName: currentUser,
        receiverUid: activeCallPartnerUid,
        receiverName: currentPrivateChatName || "",
        message: "[📞 CALL_CANCELLED]",
        timestamp: Date.now(),
        is_read: true
      });
    } catch (k) {}
  }
  if (currentCall) {
    try {
      currentCall.close();
    } catch (l) {}
    currentCall = null;
  }
  if (localStream) {
    localStream.getTracks().forEach(m => m.stop());
    localStream = null;
  }
  document.getElementById("localVideo").srcObject = null;
  document.getElementById("remoteVideo").srcObject = null;
  document.getElementById("videoCallOverlay").classList.remove("show");
  document.getElementById("videoCallStatus").textContent = "Σύνδεση...";
  callWasRejected = false;
  isUserBusy = false;
  activeCallPartnerUid = null;
  var i = document.getElementById("incomingCallOverlay");
  if (i) {
    i.remove();
  }
  window.pendingIncomingCall = null;
}