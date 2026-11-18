"use strict";
(() => {
  var fh = Object.create;
  var uf = Object.defineProperty;
  var dh = Object.getOwnPropertyDescriptor;
  var mh = Object.getOwnPropertyNames;
  var ph = Object.getPrototypeOf,
    hh = Object.prototype.hasOwnProperty;
  var Ye = (t, e) => () => {
    try {
      return (e || t((e = { exports: {} }).exports, e), e.exports);
    } catch (n) {
      throw ((e = 0), n);
    }
  };
  var gh = (t, e, n, l) => {
    if ((e && typeof e == "object") || typeof e == "function")
      for (let a of mh(e))
        !hh.call(t, a) &&
          a !== n &&
          uf(t, a, {
            get: () => e[a],
            enumerable: !(l = dh(e, a)) || l.enumerable,
          });
    return t;
  };
  var Pt = (t, e, n) => (
    (n = t != null ? fh(ph(t)) : {}),
    gh(
      e || !t || !t.__esModule
        ? uf(n, "default", { value: t, enumerable: !0 })
        : n,
      t,
    )
  );
  var yf = Ye((Y) => {
    "use strict";
    /**
     * @license React
     * react.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Xo = Symbol.for("react.transitional.element"),
      vh = Symbol.for("react.portal"),
      bh = Symbol.for("react.fragment"),
      yh = Symbol.for("react.strict_mode"),
      xh = Symbol.for("react.profiler"),
      Sh = Symbol.for("react.consumer"),
      zh = Symbol.for("react.context"),
      Th = Symbol.for("react.forward_ref"),
      Eh = Symbol.for("react.suspense"),
      Mh = Symbol.for("react.memo"),
      ff = Symbol.for("react.lazy"),
      Nh = Symbol.for("react.activity"),
      wh = Symbol.for("react.view_transition"),
      of = Symbol.iterator;
    function Ah(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (of && t[of]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var df = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      mf = Object.assign,
      pf = {};
    function Ul(t, e, n) {
      ((this.props = t),
        (this.context = e),
        (this.refs = pf),
        (this.updater = n || df));
    }
    Ul.prototype.isReactComponent = {};
    Ul.prototype.setState = function (t, e) {
      if (typeof t != "object" && typeof t != "function" && t != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, t, e, "setState");
    };
    Ul.prototype.forceUpdate = function (t) {
      this.updater.enqueueForceUpdate(this, t, "forceUpdate");
    };
    function hf() {}
    hf.prototype = Ul.prototype;
    function Qo(t, e, n) {
      ((this.props = t),
        (this.context = e),
        (this.refs = pf),
        (this.updater = n || df));
    }
    var Zo = (Qo.prototype = new hf());
    Zo.constructor = Qo;
    mf(Zo, Ul.prototype);
    Zo.isPureReactComponent = !0;
    var cf = Array.isArray;
    function Vo() {}
    var ct = { H: null, A: null, T: null, S: null },
      gf = Object.prototype.hasOwnProperty;
    function ko(t, e, n) {
      var l = n.ref;
      return {
        $$typeof: Xo,
        type: t,
        key: e,
        ref: l !== void 0 ? l : null,
        props: n,
      };
    }
    function Oh(t, e) {
      return ko(t.type, e, t.props);
    }
    function Ko(t) {
      return typeof t == "object" && t !== null && t.$$typeof === Xo;
    }
    function Ch(t) {
      var e = { "=": "=0", ":": "=2" };
      return (
        "$" +
        t.replace(/[=:]/g, function (n) {
          return e[n];
        })
      );
    }
    var rf = /\/+/g;
    function Lo(t, e) {
      return typeof t == "object" && t !== null && t.key != null
        ? Ch("" + t.key)
        : e.toString(36);
    }
    function _h(t) {
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw t.reason;
        default:
          switch (
            (typeof t.status == "string"
              ? t.then(Vo, Vo)
              : ((t.status = "pending"),
                t.then(
                  function (e) {
                    t.status === "pending" &&
                      ((t.status = "fulfilled"), (t.value = e));
                  },
                  function (e) {
                    t.status === "pending" &&
                      ((t.status = "rejected"), (t.reason = e));
                  },
                )),
            t.status)
          ) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw t.reason;
          }
      }
      throw t;
    }
    function Rl(t, e, n, l, a) {
      var i = typeof t;
      (i === "undefined" || i === "boolean") && (t = null);
      var u = !1;
      if (t === null) u = !0;
      else
        switch (i) {
          case "bigint":
          case "string":
          case "number":
            u = !0;
            break;
          case "object":
            switch (t.$$typeof) {
              case Xo:
              case vh:
                u = !0;
                break;
              case ff:
                return ((u = t._init), Rl(u(t._payload), e, n, l, a));
            }
        }
      if (u)
        return (
          (a = a(t)),
          (u = l === "" ? "." + Lo(t, 0) : l),
          cf(a)
            ? ((n = ""),
              u != null && (n = u.replace(rf, "$&/") + "/"),
              Rl(a, e, n, "", function (h) {
                return h;
              }))
            : a != null &&
              (Ko(a) &&
                (a = Oh(
                  a,
                  n +
                    (a.key == null || (t && t.key === a.key)
                      ? ""
                      : ("" + a.key).replace(rf, "$&/") + "/") +
                    u,
                )),
              e.push(a)),
          1
        );
      u = 0;
      var o = l === "" ? "." : l + ":";
      if (cf(t))
        for (var f = 0; f < t.length; f++)
          ((l = t[f]), (i = o + Lo(l, f)), (u += Rl(l, e, n, i, a)));
      else if (((f = Ah(t)), typeof f == "function"))
        for (t = f.call(t), f = 0; !(l = t.next()).done; )
          ((l = l.value), (i = o + Lo(l, f++)), (u += Rl(l, e, n, i, a)));
      else if (i === "object") {
        if (typeof t.then == "function") return Rl(_h(t), e, n, l, a);
        throw (
          (e = String(t)),
          Error(
            "Objects are not valid as a React child (found: " +
              (e === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : e) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return u;
    }
    function Ki(t, e, n) {
      if (t == null) return t;
      var l = [],
        a = 0;
      return (
        Rl(t, l, "", "", function (i) {
          return e.call(n, i, a++);
        }),
        l
      );
    }
    function Dh(t) {
      if (t._status === -1) {
        var e = t._result,
          n = e();
        (n.then(
          function (l) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 1),
              (t._result = l),
              n.status === void 0 && ((n.status = "fulfilled"), (n.value = l)));
          },
          function (l) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 2),
              (t._result = l),
              n.status === void 0 && ((n.status = "rejected"), (n.reason = l)));
          },
        ),
          t._status === -1 && ((t._status = 0), (t._result = n)));
      }
      if (t._status === 1) return t._result.default;
      throw t._result;
    }
    var sf =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          };
    function vf(t) {
      var e = ct.T,
        n = {};
      ((n.types = e !== null ? e.types : null), (ct.T = n));
      try {
        var l = t(),
          a = ct.S;
        (a !== null && a(n, l),
          typeof l == "object" &&
            l !== null &&
            typeof l.then == "function" &&
            l.then(Vo, sf));
      } catch (i) {
        sf(i);
      } finally {
        (e !== null && n.types !== null && (e.types = n.types), (ct.T = e));
      }
    }
    function bf(t) {
      var e = ct.T;
      if (e !== null) {
        var n = e.types;
        n === null ? (e.types = [t]) : n.indexOf(t) === -1 && n.push(t);
      } else vf(bf.bind(null, t));
    }
    var Rh = {
      map: Ki,
      forEach: function (t, e, n) {
        Ki(
          t,
          function () {
            e.apply(this, arguments);
          },
          n,
        );
      },
      count: function (t) {
        var e = 0;
        return (
          Ki(t, function () {
            e++;
          }),
          e
        );
      },
      toArray: function (t) {
        return (
          Ki(t, function (e) {
            return e;
          }) || []
        );
      },
      only: function (t) {
        if (!Ko(t))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return t;
      },
    };
    Y.Activity = Nh;
    Y.Children = Rh;
    Y.Component = Ul;
    Y.Fragment = bh;
    Y.Profiler = xh;
    Y.PureComponent = Qo;
    Y.StrictMode = yh;
    Y.Suspense = Eh;
    Y.ViewTransition = wh;
    Y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ct;
    Y.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (t) {
        return ct.H.useMemoCache(t);
      },
    };
    Y.addTransitionType = bf;
    Y.cache = function (t) {
      return function () {
        return t.apply(null, arguments);
      };
    };
    Y.cacheSignal = function () {
      return null;
    };
    Y.cloneElement = function (t, e, n) {
      if (t == null)
        throw Error(
          "The argument must be a React element, but you passed " + t + ".",
        );
      var l = mf({}, t.props),
        a = t.key;
      if (e != null)
        for (i in (e.key !== void 0 && (a = "" + e.key), e))
          !gf.call(e, i) ||
            i === "key" ||
            i === "__self" ||
            i === "__source" ||
            (i === "ref" && e.ref === void 0) ||
            (l[i] = e[i]);
      var i = arguments.length - 2;
      if (i === 1) l.children = n;
      else if (1 < i) {
        for (var u = Array(i), o = 0; o < i; o++) u[o] = arguments[o + 2];
        l.children = u;
      }
      return ko(t.type, a, l);
    };
    Y.createContext = function (t) {
      return (
        (t = {
          $$typeof: zh,
          _currentValue: t,
          _currentValue2: t,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (t.Provider = t),
        (t.Consumer = { $$typeof: Sh, _context: t }),
        t
      );
    };
    Y.createElement = function (t, e, n) {
      var l,
        a = {},
        i = null;
      if (e != null)
        for (l in (e.key !== void 0 && (i = "" + e.key), e))
          gf.call(e, l) &&
            l !== "key" &&
            l !== "__self" &&
            l !== "__source" &&
            (a[l] = e[l]);
      var u = arguments.length - 2;
      if (u === 1) a.children = n;
      else if (1 < u) {
        for (var o = Array(u), f = 0; f < u; f++) o[f] = arguments[f + 2];
        a.children = o;
      }
      if (t && t.defaultProps)
        for (l in ((u = t.defaultProps), u)) a[l] === void 0 && (a[l] = u[l]);
      return ko(t, i, a);
    };
    Y.createRef = function () {
      return { current: null };
    };
    Y.forwardRef = function (t) {
      return { $$typeof: Th, render: t };
    };
    Y.isValidElement = Ko;
    Y.lazy = function (t) {
      return { $$typeof: ff, _payload: { _status: -1, _result: t }, _init: Dh };
    };
    Y.memo = function (t, e) {
      return { $$typeof: Mh, type: t, compare: e === void 0 ? null : e };
    };
    Y.startTransition = vf;
    Y.unstable_useCacheRefresh = function () {
      return ct.H.useCacheRefresh();
    };
    Y.use = function (t) {
      return ct.H.use(t);
    };
    Y.useActionState = function (t, e, n) {
      return ct.H.useActionState(t, e, n);
    };
    Y.useCallback = function (t, e) {
      return ct.H.useCallback(t, e);
    };
    Y.useContext = function (t) {
      return ct.H.useContext(t);
    };
    Y.useDebugValue = function () {};
    Y.useDeferredValue = function (t, e) {
      return ct.H.useDeferredValue(t, e);
    };
    Y.useEffect = function (t, e) {
      return ct.H.useEffect(t, e);
    };
    Y.useEffectEvent = function (t) {
      return ct.H.useEffectEvent(t);
    };
    Y.useId = function () {
      return ct.H.useId();
    };
    Y.useImperativeHandle = function (t, e, n) {
      return ct.H.useImperativeHandle(t, e, n);
    };
    Y.useInsertionEffect = function (t, e) {
      return ct.H.useInsertionEffect(t, e);
    };
    Y.useLayoutEffect = function (t, e) {
      return ct.H.useLayoutEffect(t, e);
    };
    Y.useMemo = function (t, e) {
      return ct.H.useMemo(t, e);
    };
    Y.useOptimistic = function (t, e) {
      return ct.H.useOptimistic(t, e);
    };
    Y.useReducer = function (t, e, n) {
      return ct.H.useReducer(t, e, n);
    };
    Y.useRef = function (t) {
      return ct.H.useRef(t);
    };
    Y.useState = function (t) {
      return ct.H.useState(t);
    };
    Y.useSyncExternalStore = function (t, e, n) {
      return ct.H.useSyncExternalStore(t, e, n);
    };
    Y.useTransition = function () {
      return ct.H.useTransition();
    };
    Y.version = "19.3.1";
  });
  var Hl = Ye((Pb, xf) => {
    "use strict";
    xf.exports = yf();
  });
  var Cf = Ye((dt) => {
    "use strict";
    /**
     * @license React
     * scheduler.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ function Wo(t, e) {
      var n = t.length;
      t.push(e);
      t: for (; 0 < n; ) {
        var l = (n - 1) >>> 1,
          a = t[l];
        if (0 < Ji(a, e)) ((t[l] = e), (t[n] = a), (n = l));
        else break t;
      }
    }
    function je(t) {
      return t.length === 0 ? null : t[0];
    }
    function Fi(t) {
      if (t.length === 0) return null;
      var e = t[0],
        n = t.pop();
      if (n !== e) {
        t[0] = n;
        t: for (var l = 0, a = t.length, i = a >>> 1; l < i; ) {
          var u = 2 * (l + 1) - 1,
            o = t[u],
            f = u + 1,
            h = t[f];
          if (0 > Ji(o, n))
            f < a && 0 > Ji(h, o)
              ? ((t[l] = h), (t[f] = n), (l = f))
              : ((t[l] = o), (t[u] = n), (l = u));
          else if (f < a && 0 > Ji(h, n)) ((t[l] = h), (t[f] = n), (l = f));
          else break t;
        }
      }
      return e;
    }
    function Ji(t, e) {
      var n = t.sortIndex - e.sortIndex;
      return n !== 0 ? n : t.id - e.id;
    }
    dt.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((Sf = performance),
        (dt.unstable_now = function () {
          return Sf.now();
        }))
      : ((Jo = Date),
        (zf = Jo.now()),
        (dt.unstable_now = function () {
          return Jo.now() - zf;
        }));
    var Sf,
      Jo,
      zf,
      un = [],
      Mn = [],
      Uh = 1,
      be = null,
      Gt = 3,
      Io = !1,
      Ha = !1,
      qa = !1,
      Po = !1,
      Mf = typeof setTimeout == "function" ? setTimeout : null,
      Nf = typeof clearTimeout == "function" ? clearTimeout : null,
      Tf = typeof setImmediate < "u" ? setImmediate : null;
    function $i(t) {
      for (var e = je(Mn); e !== null; ) {
        if (e.callback === null) Fi(Mn);
        else if (e.startTime <= t)
          (Fi(Mn), (e.sortIndex = e.expirationTime), Wo(un, e));
        else break;
        e = je(Mn);
      }
    }
    function tc(t) {
      if (((qa = !1), $i(t), !Ha))
        if (je(un) !== null) ((Ha = !0), Bl || ((Bl = !0), ql()));
        else {
          var e = je(Mn);
          e !== null && ec(tc, e.startTime - t);
        }
    }
    var Bl = !1,
      Ba = -1,
      wf = 5,
      Af = -1;
    function Of() {
      return Po ? !0 : !(dt.unstable_now() - Af < wf);
    }
    function $o() {
      if (((Po = !1), Bl)) {
        var t = dt.unstable_now();
        Af = t;
        var e = !0;
        try {
          t: {
            ((Ha = !1), qa && ((qa = !1), Nf(Ba), (Ba = -1)), (Io = !0));
            var n = Gt;
            try {
              e: {
                for (
                  $i(t), be = je(un);
                  be !== null && !(be.expirationTime > t && Of());

                ) {
                  var l = be.callback;
                  if (typeof l == "function") {
                    ((be.callback = null), (Gt = be.priorityLevel));
                    var a = l(be.expirationTime <= t);
                    if (((t = dt.unstable_now()), typeof a == "function")) {
                      ((be.callback = a), $i(t), (e = !0));
                      break e;
                    }
                    (be === je(un) && Fi(un), $i(t));
                  } else Fi(un);
                  be = je(un);
                }
                if (be !== null) e = !0;
                else {
                  var i = je(Mn);
                  (i !== null && ec(tc, i.startTime - t), (e = !1));
                }
              }
              break t;
            } finally {
              ((be = null), (Gt = n), (Io = !1));
            }
            e = void 0;
          }
        } finally {
          e ? ql() : (Bl = !1);
        }
      }
    }
    var ql;
    typeof Tf == "function"
      ? (ql = function () {
          Tf($o);
        })
      : typeof MessageChannel < "u"
        ? ((Fo = new MessageChannel()),
          (Ef = Fo.port2),
          (Fo.port1.onmessage = $o),
          (ql = function () {
            Ef.postMessage(null);
          }))
        : (ql = function () {
            Mf($o, 0);
          });
    var Fo, Ef;
    function ec(t, e) {
      Ba = Mf(function () {
        t(dt.unstable_now());
      }, e);
    }
    dt.unstable_IdlePriority = 5;
    dt.unstable_ImmediatePriority = 1;
    dt.unstable_LowPriority = 4;
    dt.unstable_NormalPriority = 3;
    dt.unstable_Profiling = null;
    dt.unstable_UserBlockingPriority = 2;
    dt.unstable_cancelCallback = function (t) {
      t.callback = null;
    };
    dt.unstable_forceFrameRate = function (t) {
      0 > t || 125 < t
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (wf = 0 < t ? Math.floor(1e3 / t) : 5);
    };
    dt.unstable_getCurrentPriorityLevel = function () {
      return Gt;
    };
    dt.unstable_next = function (t) {
      switch (Gt) {
        case 1:
        case 2:
        case 3:
          var e = 3;
          break;
        default:
          e = Gt;
      }
      var n = Gt;
      Gt = e;
      try {
        return t();
      } finally {
        Gt = n;
      }
    };
    dt.unstable_requestPaint = function () {
      Po = !0;
    };
    dt.unstable_runWithPriority = function (t, e) {
      switch (t) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          t = 3;
      }
      var n = Gt;
      Gt = t;
      try {
        return e();
      } finally {
        Gt = n;
      }
    };
    dt.unstable_scheduleCallback = function (t, e, n) {
      var l = dt.unstable_now();
      switch (
        (typeof n == "object" && n !== null
          ? ((n = n.delay), (n = typeof n == "number" && 0 < n ? l + n : l))
          : (n = l),
        t)
      ) {
        case 1:
          var a = -1;
          break;
        case 2:
          a = 250;
          break;
        case 5:
          a = 1073741823;
          break;
        case 4:
          a = 1e4;
          break;
        default:
          a = 5e3;
      }
      return (
        (a = n + a),
        (t = {
          id: Uh++,
          callback: e,
          priorityLevel: t,
          startTime: n,
          expirationTime: a,
          sortIndex: -1,
        }),
        n > l
          ? ((t.sortIndex = n),
            Wo(Mn, t),
            je(un) === null &&
              t === je(Mn) &&
              (qa ? (Nf(Ba), (Ba = -1)) : (qa = !0), ec(tc, n - l)))
          : ((t.sortIndex = a),
            Wo(un, t),
            Ha || Io || ((Ha = !0), Bl || ((Bl = !0), ql()))),
        t
      );
    };
    dt.unstable_shouldYield = Of;
    dt.unstable_wrapCallback = function (t) {
      var e = Gt;
      return function () {
        var n = Gt;
        Gt = e;
        try {
          return t.apply(this, arguments);
        } finally {
          Gt = n;
        }
      };
    };
  });
  var Df = Ye((ey, _f) => {
    "use strict";
    _f.exports = Cf();
  });
  var Hf = Ye((Lt) => {
    "use strict";
    /**
     * @license React
     * react-dom.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Hh = Hl();
    function Uf(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          e += "&args[]=" + encodeURIComponent(arguments[n]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Nn() {}
    var Zt = {
        d: {
          f: Nn,
          r: function () {
            throw Error(Uf(522));
          },
          D: Nn,
          C: Nn,
          L: Nn,
          m: Nn,
          X: Nn,
          S: Nn,
          M: Nn,
        },
        p: 0,
        findDOMNode: null,
      },
      qh = Symbol.for("react.portal"),
      Bh = Symbol.for("react.recoverable"),
      Rf = Symbol.for("react.optimistic_key");
    function Yh(t, e, n) {
      var l =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: qh,
        key: l == null ? null : l === Rf ? Rf : "" + l,
        children: t,
        containerInfo: e,
        implementation: n,
      };
    }
    var Ya = Hh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Wi(t, e) {
      if (t === "font") return "";
      if (typeof e == "string") return e === "use-credentials" ? e : "";
    }
    Lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Zt;
    Lt.browser = function (t) {
      return { $$typeof: Bh, _reason: t };
    };
    Lt.createPortal = function (t, e) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11))
        throw Error(Uf(299));
      return Yh(t, e, null, n);
    };
    Lt.flushSync = function (t) {
      var e = Ya.T,
        n = Zt.p;
      try {
        if (((Ya.T = null), (Zt.p = 2), t)) return t();
      } finally {
        ((Ya.T = e), (Zt.p = n), Zt.d.f());
      }
    };
    Lt.preconnect = function (t, e) {
      typeof t == "string" &&
        (e
          ? ((e = e.crossOrigin),
            (e =
              typeof e == "string"
                ? e === "use-credentials"
                  ? e
                  : ""
                : void 0))
          : (e = null),
        Zt.d.C(t, e));
    };
    Lt.prefetchDNS = function (t) {
      typeof t == "string" && Zt.d.D(t);
    };
    Lt.preinit = function (t, e) {
      if (typeof t == "string" && e && typeof e.as == "string") {
        var n = e.as,
          l = Wi(n, e.crossOrigin),
          a = typeof e.integrity == "string" ? e.integrity : void 0,
          i = typeof e.fetchPriority == "string" ? e.fetchPriority : void 0;
        n === "style"
          ? Zt.d.S(t, typeof e.precedence == "string" ? e.precedence : void 0, {
              crossOrigin: l,
              integrity: a,
              fetchPriority: i,
            })
          : n === "script" &&
            Zt.d.X(t, {
              crossOrigin: l,
              integrity: a,
              fetchPriority: i,
              nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            });
      }
    };
    Lt.preinitModule = function (t, e) {
      if (typeof t == "string")
        if (typeof e == "object" && e !== null) {
          if (e.as == null || e.as === "script") {
            var n = Wi(e.as, e.crossOrigin);
            Zt.d.M(t, {
              crossOrigin: n,
              integrity: typeof e.integrity == "string" ? e.integrity : void 0,
              nonce: typeof e.nonce == "string" ? e.nonce : void 0,
              fetchPriority:
                typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
            });
          }
        } else e == null && Zt.d.M(t);
    };
    Lt.preload = function (t, e) {
      if (
        typeof t == "string" &&
        typeof e == "object" &&
        e !== null &&
        typeof e.as == "string"
      ) {
        var n = e.as,
          l = Wi(n, e.crossOrigin);
        Zt.d.L(t, n, {
          crossOrigin: l,
          integrity: typeof e.integrity == "string" ? e.integrity : void 0,
          nonce: typeof e.nonce == "string" ? e.nonce : void 0,
          type: typeof e.type == "string" ? e.type : void 0,
          fetchPriority:
            typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          referrerPolicy:
            typeof e.referrerPolicy == "string" ? e.referrerPolicy : void 0,
          imageSrcSet:
            typeof e.imageSrcSet == "string" ? e.imageSrcSet : void 0,
          imageSizes: typeof e.imageSizes == "string" ? e.imageSizes : void 0,
          media: typeof e.media == "string" ? e.media : void 0,
        });
      }
    };
    Lt.preloadModule = function (t, e) {
      if (typeof t == "string")
        if (e) {
          var n = Wi(e.as, e.crossOrigin);
          Zt.d.m(t, {
            as: typeof e.as == "string" && e.as !== "script" ? e.as : void 0,
            crossOrigin: n,
            integrity: typeof e.integrity == "string" ? e.integrity : void 0,
            nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            fetchPriority:
              typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          });
        } else Zt.d.m(t);
    };
    Lt.requestFormReset = function (t) {
      Zt.d.r(t);
    };
    Lt.unstable_batchedUpdates = function (t, e) {
      return t(e);
    };
    Lt.useFormState = function (t, e, n) {
      return Ya.H.useFormState(t, e, n);
    };
    Lt.useFormStatus = function () {
      return Ya.H.useHostTransitionStatus();
    };
    Lt.version = "19.3.1";
  });
  var Yf = Ye((ly, Bf) => {
    "use strict";
    function qf() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(qf);
        } catch (t) {
          console.error(t);
        }
    }
    (qf(), (Bf.exports = Hf()));
  });
  var E1 = Ye((Ro) => {
    "use strict";
    /**
     * @license React
     * react-dom-client.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var wt = Df(),
      Tm = Hl(),
      jh = Yf();
    function N(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          e += "&args[]=" + encodeURIComponent(arguments[n]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Em(t) {
      return !(
        !t ||
        (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
      );
    }
    function Mi(t) {
      for (var e = t, n = e; n && !n.alternate; )
        ((e = n), (e.flags & 4098) !== 0 && (t = e.return), (n = e.return));
      for (; e.return; ) e = e.return;
      return e.tag === 3 ? t : null;
    }
    function Mm(t) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (
          (e === null &&
            ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function Nm(t) {
      if (t.tag === 31) {
        var e = t.memoizedState;
        if (
          (e === null &&
            ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function jf(t) {
      if (Mi(t) !== t) throw Error(N(188));
    }
    function Gh(t) {
      var e = t.alternate;
      if (!e) {
        if (((e = Mi(t)), e === null)) throw Error(N(188));
        return e !== t ? null : t;
      }
      for (var n = t, l = e; ; ) {
        var a = n.return;
        if (a === null) break;
        var i = a.alternate;
        if (i === null) {
          if (((l = a.return), l !== null)) {
            n = l;
            continue;
          }
          break;
        }
        if (a.child === i.child) {
          for (i = a.child; i; ) {
            if (i === n) return (jf(a), t);
            if (i === l) return (jf(a), e);
            i = i.sibling;
          }
          throw Error(N(188));
        }
        if (n.return !== l.return) ((n = a), (l = i));
        else {
          for (var u = !1, o = a.child; o; ) {
            if (o === n) {
              ((u = !0), (n = a), (l = i));
              break;
            }
            if (o === l) {
              ((u = !0), (l = a), (n = i));
              break;
            }
            o = o.sibling;
          }
          if (!u) {
            for (o = i.child; o; ) {
              if (o === n) {
                ((u = !0), (n = i), (l = a));
                break;
              }
              if (o === l) {
                ((u = !0), (l = i), (n = a));
                break;
              }
              o = o.sibling;
            }
            if (!u) throw Error(N(189));
          }
        }
        if (n.alternate !== l) throw Error(N(190));
      }
      if (n.tag !== 3) throw Error(N(188));
      return n.stateNode.current === n ? t : e;
    }
    function wm(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t;
      for (t = t.child; t !== null; ) {
        if (((e = wm(t)), e !== null)) return e;
        t = t.sibling;
      }
      return null;
    }
    function ie(t, e, n, l, a, i) {
      for (; t !== null; ) {
        if (
          ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, l, a, i)) ||
          ((t.tag !== 22 || t.memoizedState === null) &&
            (e || (t.tag !== 5 && t.tag !== 27)) &&
            ie(t.child, e, n, l, a, i))
        )
          return !0;
        t = t.sibling;
      }
      return !1;
    }
    function Nl(t) {
      for (t = t.return; t !== null; ) {
        if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
        t = t.return;
      }
      return null;
    }
    function Gf(t) {
      var e = !1;
      for (
        t = t.return;
        t !== null &&
        (t.tag === 4 && (e = !0),
        !(t.tag === 3 || t.tag === 5 || t.tag === 27));

      )
        t = t.return;
      return e;
    }
    function Am(t) {
      var e = [null, null],
        n = Nl(t);
      return (n === null || Om(e, t, n.child, { foundSelf: !1 }), e);
    }
    function Om(t, e, n, l) {
      for (; n !== null; ) {
        if (n === e) l.foundSelf = !0;
        else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
          if (l.foundSelf) return ((t[1] = n), !0);
          t[0] = n;
        } else if (
          (n.tag !== 22 || n.memoizedState === null) &&
          Om(t, e, n.child, l)
        )
          return !0;
        n = n.sibling;
      }
      return !1;
    }
    function Nt(t) {
      switch (t.tag) {
        case 5:
        case 27:
        case 6:
          return t.stateNode;
        case 3:
          return t.stateNode.containerInfo;
        default:
          throw Error(N(559));
      }
    }
    var Ql = null,
      Rc = null;
    function Lh(t, e, n) {
      return t === n ? !0 : t === e ? ((Ql = t), !0) : !1;
    }
    function Vh(t, e, n) {
      return t === n
        ? ((Rc = t), !1)
        : t === e
          ? (Rc !== null && (Ql = t), !0)
          : !1;
    }
    function Lf(t) {
      if (t === null) return null;
      do t = t === null ? null : t.return;
      while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
      return t || null;
    }
    function Uc(t, e, n) {
      for (var l = 0, a = t; a; a = n(a)) l++;
      a = 0;
      for (var i = e; i; i = n(i)) a++;
      for (; 0 < l - a; ) ((t = n(t)), l--);
      for (; 0 < a - l; ) ((e = n(e)), a--);
      for (; l--; ) {
        if (t === e || (e !== null && t === e.alternate)) return t;
        ((t = n(t)), (e = n(e)));
      }
      return null;
    }
    var ot = Object.assign,
      Xh = Symbol.for("react.element"),
      Ii = Symbol.for("react.transitional.element"),
      Za = Symbol.for("react.portal"),
      Zl = Symbol.for("react.fragment"),
      Cm = Symbol.for("react.strict_mode"),
      Hc = Symbol.for("react.profiler"),
      _m = Symbol.for("react.consumer"),
      Ze = Symbol.for("react.context"),
      Qr = Symbol.for("react.forward_ref"),
      qc = Symbol.for("react.suspense"),
      Bc = Symbol.for("react.suspense_list"),
      Zr = Symbol.for("react.memo"),
      Cn = Symbol.for("react.lazy"),
      Yc = Symbol.for("react.activity"),
      Qh = Symbol.for("react.legacy_hidden"),
      Zh = Symbol.for("react.memo_cache_sentinel"),
      jc = Symbol.for("react.view_transition"),
      kh = Symbol.for("react.recoverable"),
      Vf = Symbol.iterator;
    function ja(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (Vf && t[Vf]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var Kh = Symbol.for("react.client.reference");
    function Gc(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === Kh ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case Zl:
          return "Fragment";
        case Hc:
          return "Profiler";
        case Cm:
          return "StrictMode";
        case qc:
          return "Suspense";
        case Bc:
          return "SuspenseList";
        case Yc:
          return "Activity";
        case jc:
          return "ViewTransition";
      }
      if (typeof t == "object")
        switch (t.$$typeof) {
          case Za:
            return "Portal";
          case Ze:
            return t.displayName || "Context";
          case _m:
            return (t._context.displayName || "Context") + ".Consumer";
          case Qr:
            var e = t.render;
            return (
              (t = t.displayName),
              t ||
                ((t = e.displayName || e.name || ""),
                (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
              t
            );
          case Zr:
            return (
              (e = t.displayName || null),
              e !== null ? e : Gc(t.type) || "Memo"
            );
          case Cn:
            ((e = t._payload), (t = t._init));
            try {
              return Gc(t(e));
            } catch {}
        }
      return null;
    }
    var ka = Array.isArray,
      B = Tm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      F = jh.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ml = { pending: !1, data: null, method: null, action: null },
      Lc = [],
      kl = -1;
    function Ie(t) {
      return { current: t };
    }
    function Ht(t) {
      0 > kl || ((t.current = Lc[kl]), (Lc[kl] = null), kl--);
    }
    function ft(t, e) {
      (kl++, (Lc[kl] = t.current), (t.current = e));
    }
    var $e = Ie(null),
      ri = Ie(null),
      jn = Ie(null),
      Yu = Ie(null);
    function ju(t, e) {
      switch ((ft(jn, e), ft(ri, t), ft($e, null), e.nodeType)) {
        case 9:
        case 11:
          t = (t = e.documentElement) && (t = t.namespaceURI) ? nm(t) : 0;
          break;
        default:
          if (((t = e.tagName), (e = e.namespaceURI)))
            ((e = nm(e)), (t = Pp(e, t)));
          else
            switch (t) {
              case "svg":
                t = 1;
                break;
              case "math":
                t = 2;
                break;
              default:
                t = 0;
            }
      }
      (Ht($e), ft($e, t));
    }
    function da() {
      (Ht($e), Ht(ri), Ht(jn));
    }
    function Vc(t) {
      var e = t.memoizedState;
      (e !== null && ((za._currentValue = e.memoizedState), ft(Yu, t)),
        (e = $e.current));
      var n = Pp(e, t.type);
      e !== n && (ft(ri, t), ft($e, n));
    }
    function Gu(t) {
      (ri.current === t && (Ht($e), Ht(ri)),
        Yu.current === t && (Ht(Yu), (za._currentValue = ml)));
    }
    var nc, Xf;
    function An(t) {
      if (nc === void 0)
        try {
          throw Error();
        } catch (n) {
          var e = n.stack.trim().match(/\n( *(at )?)/);
          ((nc = (e && e[1]) || ""),
            (Xf =
              -1 <
              n.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < n.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        nc +
        t +
        Xf
      );
    }
    var lc = !1;
    function ac(t, e) {
      if (!t || lc) return "";
      lc = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = {
          DetermineComponentFrameRoot: function () {
            try {
              if (e) {
                var s = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(s.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(s, []);
                  } catch (S) {
                    var m = S;
                  }
                  Reflect.construct(t, [], s);
                } else {
                  try {
                    s.call();
                  } catch (S) {
                    m = S;
                  }
                  s = !1;
                  try {
                    var g = Object.getOwnPropertyDescriptor(
                      t.prototype,
                      "props",
                    );
                    (Object.defineProperty(t.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (s = !0),
                      new t());
                  } finally {
                    s &&
                      (g !== void 0
                        ? Object.defineProperty(t.prototype, "props", g)
                        : delete t.prototype.props);
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (S) {
                  m = S;
                }
                (s = t()) &&
                  typeof s.catch == "function" &&
                  s.catch(function () {});
              }
            } catch (S) {
              if (S && m && typeof S.stack == "string")
                return [S.stack, m.stack];
            }
            return [null, null];
          },
        };
        l.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var a = Object.getOwnPropertyDescriptor(
          l.DetermineComponentFrameRoot,
          "name",
        );
        a &&
          a.configurable &&
          Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var i = l.DetermineComponentFrameRoot(),
          u = i[0],
          o = i[1];
        if (u && o) {
          var f = u.split(`
`),
            h = o.split(`
`);
          for (
            a = l = 0;
            l < f.length && !f[l].includes("DetermineComponentFrameRoot");

          )
            l++;
          for (
            ;
            a < h.length && !h[a].includes("DetermineComponentFrameRoot");

          )
            a++;
          if (l === f.length || a === h.length)
            for (
              l = f.length - 1, a = h.length - 1;
              1 <= l && 0 <= a && f[l] !== h[a];

            )
              a--;
          for (; 1 <= l && 0 <= a; l--, a--)
            if (f[l] !== h[a]) {
              if (l !== 1 || a !== 1)
                do
                  if ((l--, a--, 0 > a || f[l] !== h[a])) {
                    var r =
                      `
` + f[l].replace(" at new ", " at ");
                    return (
                      t.displayName &&
                        r.includes("<anonymous>") &&
                        (r = r.replace("<anonymous>", t.displayName)),
                      r
                    );
                  }
                while (1 <= l && 0 <= a);
              break;
            }
        }
      } finally {
        ((lc = !1), (Error.prepareStackTrace = n));
      }
      return (n = t ? t.displayName || t.name : "") ? An(n) : "";
    }
    function Jh(t, e) {
      switch (t.tag) {
        case 26:
        case 27:
        case 5:
          return An(t.type);
        case 16:
          return An("Lazy");
        case 13:
          return t.child !== e && e !== null
            ? An("Suspense Fallback")
            : An("Suspense");
        case 19:
          return An("SuspenseList");
        case 0:
        case 15:
          return ac(t.type, !1);
        case 11:
          return ac(t.type.render, !1);
        case 1:
          return ac(t.type, !0);
        case 31:
          return An("Activity");
        case 30:
          return An("ViewTransition");
        default:
          return "";
      }
    }
    function Qf(t) {
      try {
        var e = "",
          n = null;
        do ((e += Jh(t, n)), (n = t), (t = t.return));
        while (t);
        return e;
      } catch (l) {
        return (
          `
Error generating stack: ` +
          l.message +
          `
` +
          l.stack
        );
      }
    }
    var Xc = Object.prototype.hasOwnProperty,
      kr = wt.unstable_scheduleCallback,
      ic = wt.unstable_cancelCallback,
      $h = wt.unstable_shouldYield,
      Fh = wt.unstable_requestPaint,
      de = wt.unstable_now,
      Wh = wt.unstable_getCurrentPriorityLevel,
      Dm = wt.unstable_ImmediatePriority,
      Rm = wt.unstable_UserBlockingPriority,
      Lu = wt.unstable_NormalPriority,
      Ih = wt.unstable_LowPriority,
      Um = wt.unstable_IdlePriority,
      Ph = wt.log,
      tg = wt.unstable_setDisableYieldValue,
      Ni = null,
      me = null;
    function Rn(t) {
      if (
        (typeof Ph == "function" && tg(t),
        me && typeof me.setStrictMode == "function")
      )
        try {
          me.setStrictMode(Ni, t);
        } catch {}
    }
    var pe = Math.clz32 ? Math.clz32 : lg,
      eg = Math.log,
      ng = Math.LN2;
    function lg(t) {
      return ((t >>>= 0), t === 0 ? 32 : (31 - ((eg(t) / ng) | 0)) | 0);
    }
    var Pi = 256,
      tu = 262144,
      eu = 4194304;
    function cl(t) {
      var e = t & 42;
      if (e !== 0) return e;
      switch (t & -t) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return t & -t;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return t & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return t;
      }
    }
    function po(t, e, n) {
      var l = t.pendingLanes;
      if (l === 0) return 0;
      var a = 0,
        i = t.suspendedLanes,
        u = t.pingedLanes;
      t = t.warmLanes;
      var o = l & 134217727;
      return (
        o !== 0
          ? ((l = o & ~i),
            l !== 0
              ? (a = cl(l))
              : ((u &= o),
                u !== 0
                  ? (a = cl(u))
                  : n || ((n = o & ~t), n !== 0 && (a = cl(n)))))
          : ((o = l & ~i),
            o !== 0
              ? (a = cl(o))
              : u !== 0
                ? (a = cl(u))
                : n || ((n = l & ~t), n !== 0 && (a = cl(n)))),
        a === 0
          ? 0
          : e !== 0 &&
              e !== a &&
              (e & i) === 0 &&
              ((i = a & -a),
              (n = e & -e),
              i >= n || (i === 32 && (n & 4194048) !== 0))
            ? e
            : a
      );
    }
    function wi(t, e) {
      return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
    }
    function Hm(t, e) {
      (e & 8) !== 0 && (e |= e & 32);
      var n = t.entangledLanes;
      if (n !== 0)
        for (t = t.entanglements, n &= e; 0 < n; ) {
          var l = 31 - pe(n),
            a = 1 << l;
          ((e |= t[l]), (n &= ~a));
        }
      return e;
    }
    function ag(t, e) {
      switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return e + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function qm() {
      var t = eu;
      return ((eu <<= 1), (eu & 62914560) === 0 && (eu = 4194304), t);
    }
    function uc(t) {
      for (var e = [], n = 0; 31 > n; n++) e.push(t);
      return e;
    }
    function Ai(t, e) {
      ((t.pendingLanes |= e),
        e !== 268435456 &&
          ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
    }
    function ig(t, e, n, l, a, i) {
      var u = t.pendingLanes;
      ((t.pendingLanes = n),
        (t.suspendedLanes = 0),
        (t.pingedLanes = 0),
        (t.warmLanes = 0),
        (t.expiredLanes &= n),
        (t.entangledLanes &= n),
        (t.errorRecoveryDisabledLanes &= n),
        (t.shellSuspendCounter = 0));
      var o = t.entanglements,
        f = t.expirationTimes,
        h = t.hiddenUpdates;
      for (n = u & ~n; 0 < n; ) {
        var r = 31 - pe(n),
          s = 1 << r;
        ((o[r] = 0), (f[r] = -1));
        var m = h[r];
        if (m !== null)
          for (h[r] = null, r = 0; r < m.length; r++) {
            var g = m[r];
            g !== null && (g.lane &= -536870913);
          }
        n &= ~s;
      }
      (l !== 0 && Bm(t, l, 0),
        i !== 0 &&
          a === 0 &&
          t.tag !== 0 &&
          (t.suspendedLanes |= i & ~(u & ~e)));
    }
    function Bm(t, e, n) {
      ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
      var l = 31 - pe(e);
      ((t.entangledLanes |= e),
        (t.entanglements[l] = t.entanglements[l] | 1073741824 | (n & 261930)));
    }
    function Ym(t, e) {
      var n = (t.entangledLanes |= e);
      for (t = t.entanglements; n; ) {
        var l = 31 - pe(n),
          a = 1 << l;
        ((a & e) | (t[l] & e) && (t[l] |= e), (n &= ~a));
      }
    }
    function jm(t, e) {
      var n = e & -e;
      return (
        (n = (n & 42) !== 0 ? 1 : Kr(n)),
        (n & (t.suspendedLanes | e)) !== 0 ? 0 : n
      );
    }
    function Kr(t) {
      switch (t) {
        case 2:
          t = 1;
          break;
        case 8:
          t = 4;
          break;
        case 32:
          t = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          t = 128;
          break;
        case 268435456:
          t = 134217728;
          break;
        default:
          t = 0;
      }
      return t;
    }
    function Jr(t) {
      return (
        (t &= -t),
        2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function Gm() {
      var t = F.p;
      return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : S1(t.type));
    }
    function Zf(t, e) {
      var n = F.p;
      try {
        return ((F.p = t), e());
      } finally {
        F.p = n;
      }
    }
    var yn = Math.random().toString(36).slice(2),
      Rt = "__reactFiber$" + yn,
      ue = "__reactProps$" + yn,
      Ma = "__reactContainer$" + yn,
      kf = "__reactEvents$" + yn,
      ug = "__reactListeners$" + yn,
      og = "__reactHandles$" + yn,
      Kf = "__reactResources$" + yn,
      Oi = "__reactMarker$" + yn,
      Vu = "__reactLoad$" + yn;
    function ho(t) {
      (delete t[Rt], delete t[ue], delete t[ug], delete t[og]);
    }
    function fl(t) {
      var e;
      if ((e = t[Rt])) return e;
      for (var n = t.parentNode; n; ) {
        if ((e = n[Ma] || n[Rt])) {
          if (
            ((n = e.alternate),
            e.child !== null || (n !== null && n.child !== null))
          )
            for (t = sm(t); t !== null; ) {
              if ((n = t[Rt])) return n;
              t = sm(t);
            }
          return e;
        }
        ((t = n), (n = t.parentNode));
      }
      return null;
    }
    function Na(t) {
      if ((t = t[Rt] || t[Ma])) {
        var e = t.tag;
        if (
          e === 5 ||
          e === 6 ||
          e === 13 ||
          e === 31 ||
          e === 26 ||
          e === 27 ||
          e === 3
        )
          return t;
      }
      return null;
    }
    function Ka(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
      throw Error(N(33));
    }
    function na(t) {
      var e = t[Kf];
      return (
        e ||
          (e = t[Kf] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        e
      );
    }
    function Ct(t) {
      t[Oi] = !0;
    }
    function Lm(t) {
      t[Vu] = void 0;
    }
    var Vm = new Set(),
      Xm = {};
    function wl(t, e) {
      (ma(t, e), ma(t + "Capture", e));
    }
    function ma(t, e) {
      for (Xm[t] = e, t = 0; t < e.length; t++) Vm.add(e[t]);
    }
    var cg = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      Jf = {},
      $f = {};
    function rg(t) {
      return Xc.call($f, t)
        ? !0
        : Xc.call(Jf, t)
          ? !1
          : cg.test(t)
            ? ($f[t] = !0)
            : ((Jf[t] = !0), !1);
    }
    var J = !1;
    function Ff() {
      var t = J;
      return ((J = !1), t);
    }
    function yu(t, e, n) {
      if (rg(e))
        if (n === null) t.removeAttribute(e);
        else {
          switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
              t.removeAttribute(e);
              return;
            case "boolean":
              var l = e.toLowerCase().slice(0, 5);
              if (l !== "data-" && l !== "aria-") {
                t.removeAttribute(e);
                return;
              }
          }
          t.setAttribute(e, n);
        }
    }
    function nu(t, e, n) {
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(e);
            return;
        }
        t.setAttribute(e, n);
      }
    }
    function on(t, e, n, l) {
      if (l === null) t.removeAttribute(n);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(n);
            return;
        }
        t.setAttributeNS(e, n, l);
      }
    }
    function ce(t) {
      switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return t;
        case "object":
          return t;
        default:
          return "";
      }
    }
    function Qm(t) {
      var e = t.type;
      return (
        (t = t.nodeName) &&
        t.toLowerCase() === "input" &&
        (e === "checkbox" || e === "radio")
      );
    }
    function sg(t, e, n) {
      var l = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
      if (
        !t.hasOwnProperty(e) &&
        typeof l < "u" &&
        typeof l.get == "function" &&
        typeof l.set == "function"
      ) {
        var a = l.get,
          i = l.set;
        return (
          Object.defineProperty(t, e, {
            configurable: !0,
            get: function () {
              return a.call(this);
            },
            set: function (u) {
              ((n = "" + u), i.call(this, u));
            },
          }),
          Object.defineProperty(t, e, { enumerable: l.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (u) {
              n = "" + u;
            },
            stopTracking: function () {
              ((t._valueTracker = null), delete t[e]);
            },
          }
        );
      }
    }
    function Qc(t) {
      if (!t._valueTracker) {
        var e = Qm(t) ? "checked" : "value";
        t._valueTracker = sg(t, e, "" + t[e]);
      }
    }
    function Zm(t) {
      if (!t) return !1;
      var e = t._valueTracker;
      if (!e) return !0;
      var n = e.getValue(),
        l = "";
      return (
        t && (l = Qm(t) ? (t.checked ? "true" : "false") : t.value),
        (t = l),
        t !== n ? (e.setValue(t), !0) : !1
      );
    }
    var fg = /[\n"\\]/g;
    function Te(t) {
      return t.replace(fg, function (e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      });
    }
    function Zc(t, e, n, l, a, i, u, o) {
      ((t.name = ""),
        u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean"
          ? (t.type = u)
          : t.removeAttribute("type"),
        e != null
          ? u === "number"
            ? ((e === 0 && t.value === "") || t.value != e) &&
              (t.value = "" + ce(e))
            : t.value !== "" + ce(e) && (t.value = "" + ce(e))
          : (u !== "submit" && u !== "reset") || t.removeAttribute("value"),
        e != null
          ? u === "number" && t.value == e
            ? oc(t, ce(t.value))
            : oc(t, ce(e))
          : n != null
            ? oc(t, ce(n))
            : l != null && t.removeAttribute("value"),
        a == null && i != null && (t.defaultChecked = !!i),
        a != null &&
          (t.checked = a && typeof a != "function" && typeof a != "symbol"),
        o != null &&
        typeof o != "function" &&
        typeof o != "symbol" &&
        typeof o != "boolean"
          ? (t.name = "" + ce(o))
          : t.removeAttribute("name"));
    }
    function km(t, e, n, l, a, i, u, o) {
      if (
        (i != null &&
          typeof i != "function" &&
          typeof i != "symbol" &&
          typeof i != "boolean" &&
          (t.type = i),
        e != null || n != null)
      ) {
        if (!((i !== "submit" && i !== "reset") || e != null)) {
          Qc(t);
          return;
        }
        ((n = n != null ? "" + ce(n) : ""),
          (e = e != null ? "" + ce(e) : n),
          o || e === t.value || (t.value = e),
          (t.defaultValue = e));
      }
      ((l = l ?? a),
        (l = typeof l != "function" && typeof l != "symbol" && !!l),
        (t.checked = o ? t.checked : !!l),
        (t.defaultChecked = !!l),
        u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          typeof u != "boolean" &&
          (t.name = u),
        Qc(t));
    }
    function oc(t, e) {
      t.defaultValue !== "" + e && (t.defaultValue = "" + e);
    }
    function la(t, e, n, l) {
      if (((t = t.options), e)) {
        e = {};
        for (var a = 0; a < n.length; a++) e["$" + n[a]] = !0;
        for (n = 0; n < t.length; n++)
          ((a = e.hasOwnProperty("$" + t[n].value)),
            t[n].selected !== a && (t[n].selected = a),
            a && l && (t[n].defaultSelected = !0));
      } else {
        for (n = "" + ce(n), e = null, a = 0; a < t.length; a++) {
          if (t[a].value === n) {
            ((t[a].selected = !0), l && (t[a].defaultSelected = !0));
            return;
          }
          e !== null || t[a].disabled || (e = t[a]);
        }
        e !== null && (e.selected = !0);
      }
    }
    function Km(t, e, n) {
      if (
        e != null &&
        ((e = "" + ce(e)), e !== t.value && (t.value = e), n == null)
      ) {
        t.defaultValue !== e && (t.defaultValue = e);
        return;
      }
      t.defaultValue = n != null ? "" + ce(n) : "";
    }
    function Jm(t, e, n, l) {
      if (e == null) {
        if (l != null) {
          if (n != null) throw Error(N(92));
          if (ka(l)) {
            if (1 < l.length) throw Error(N(93));
            l = l[0];
          }
          n = l;
        }
        (n == null && (n = ""), (e = n));
      }
      ((n = ce(e)),
        (t.defaultValue = n),
        (l = t.textContent),
        l === n && l !== "" && l !== null && (t.value = l),
        Qc(t));
    }
    function pa(t, e) {
      if (e) {
        var n = t.firstChild;
        if (n && n === t.lastChild && n.nodeType === 3) {
          n.nodeValue = e;
          return;
        }
      }
      t.textContent = e;
    }
    var dg = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function Wf(t, e, n) {
      var l = e.indexOf("--") === 0;
      n == null || typeof n == "boolean" || n === ""
        ? l
          ? t.setProperty(e, "")
          : e === "float"
            ? (t.cssFloat = "")
            : (t[e] = "")
        : l
          ? t.setProperty(e, n)
          : typeof n != "number" || n === 0 || dg.has(e)
            ? e === "float"
              ? (t.cssFloat = n)
              : (t[e] = ("" + n).trim())
            : (t[e] = n + "px");
    }
    function $m(t, e, n) {
      if (e != null && typeof e != "object") throw Error(N(62));
      if (((t = t.style), n != null)) {
        for (var l in n)
          !n.hasOwnProperty(l) ||
            (e != null && e.hasOwnProperty(l)) ||
            (l.indexOf("--") === 0
              ? t.setProperty(l, "")
              : l === "float"
                ? (t.cssFloat = "")
                : (t[l] = ""),
            (J = !0));
        for (var a in e)
          ((l = e[a]),
            e.hasOwnProperty(a) && n[a] !== l && (Wf(t, a, l), (J = !0)));
      } else for (var i in e) e.hasOwnProperty(i) && Wf(t, i, e[i]);
    }
    function $r(t) {
      if (t.indexOf("-") === -1) return !1;
      switch (t) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var mg = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["maskType", "mask-type"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"],
      ]),
      pg =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function xu(t) {
      return pg.test("" + t)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : t;
    }
    function ke() {}
    var kc = null;
    function Fr(t) {
      return (
        (t = t.target || t.srcElement || window),
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
      );
    }
    var Kl = null,
      aa = null;
    function If(t) {
      var e = Na(t);
      if (e && (t = e.stateNode)) {
        var n = t[ue] || null;
        t: switch (((t = e.stateNode), e.type)) {
          case "input":
            if (
              (Zc(
                t,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (e = n.name),
              n.type === "radio" && e != null)
            ) {
              for (n = t; n.parentNode; ) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  'input[name="' + Te("" + e) + '"][type="radio"]',
                ),
                  e = 0;
                e < n.length;
                e++
              ) {
                var l = n[e];
                if (l !== t && l.form === t.form) {
                  var a = l[ue] || null;
                  if (!a) throw Error(N(90));
                  Zc(
                    l,
                    a.value,
                    a.defaultValue,
                    a.defaultValue,
                    a.checked,
                    a.defaultChecked,
                    a.type,
                    a.name,
                  );
                }
              }
              for (e = 0; e < n.length; e++)
                ((l = n[e]), l.form === t.form && Zm(l));
            }
            break t;
          case "textarea":
            Km(t, n.value, n.defaultValue);
            break t;
          case "select":
            ((e = n.value), e != null && la(t, !!n.multiple, e, !1));
        }
      }
    }
    var cc = !1;
    function Fm(t, e, n) {
      if (cc) return t(e, n);
      cc = !0;
      try {
        var l = t(e);
        return l;
      } finally {
        if (
          ((cc = !1),
          (Kl !== null || aa !== null) &&
            (Oo(), Kl && ((e = Kl), (t = aa), (aa = Kl = null), If(e), t)))
        )
          for (e = 0; e < t.length; e++) If(t[e]);
      }
    }
    function si(t, e) {
      var n = t.stateNode;
      if (n === null) return null;
      var l = n[ue] || null;
      if (l === null) return null;
      n = l[e];
      t: switch (e) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((l = !l.disabled) ||
            ((t = t.type),
            (l = !(
              t === "button" ||
              t === "input" ||
              t === "select" ||
              t === "textarea"
            ))),
            (t = !l));
          break t;
        default:
          t = !1;
      }
      if (t) return null;
      if (n && typeof n != "function") throw Error(N(231, e, typeof n));
      return n;
    }
    var mn = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      Kc = !1;
    if (mn)
      try {
        ((Yl = {}),
          Object.defineProperty(Yl, "passive", {
            get: function () {
              Kc = !0;
            },
          }),
          window.addEventListener("test", Yl, Yl),
          window.removeEventListener("test", Yl, Yl));
      } catch {
        Kc = !1;
      }
    var Yl,
      Un = null,
      Wr = null,
      Su = null;
    function Wm() {
      if (Su) return Su;
      var t,
        e = Wr,
        n = e.length,
        l,
        a = "value" in Un ? Un.value : Un.textContent,
        i = a.length;
      for (t = 0; t < n && e[t] === a[t]; t++);
      var u = n - t;
      for (l = 1; l <= u && e[n - l] === a[i - l]; l++);
      return (Su = a.slice(t, 1 < l ? 1 - l : void 0));
    }
    function zu(t) {
      var e = t.keyCode;
      return (
        "charCode" in t
          ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
          : (t = e),
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
      );
    }
    function lu() {
      return !0;
    }
    function Pf() {
      return !1;
    }
    function $t(t) {
      function e(n, l, a, i, u) {
        ((this._reactName = n),
          (this._targetInst = a),
          (this.type = l),
          (this.nativeEvent = i),
          (this.target = u),
          (this.currentTarget = null));
        for (var o in t)
          t.hasOwnProperty(o) && ((n = t[o]), (this[o] = n ? n(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented != null
              ? i.defaultPrevented
              : i.returnValue === !1
          )
            ? lu
            : Pf),
          (this.isPropagationStopped = Pf),
          this
        );
      }
      return (
        ot(e.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n &&
              (n.preventDefault
                ? n.preventDefault()
                : typeof n.returnValue != "unknown" && (n.returnValue = !1),
              (this.isDefaultPrevented = lu));
          },
          stopPropagation: function () {
            var n = this.nativeEvent;
            n &&
              (n.stopPropagation
                ? n.stopPropagation()
                : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
              (this.isPropagationStopped = lu));
          },
          persist: function () {},
          isPersistent: lu,
        }),
        e
      );
    }
    var tl = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (t) {
          return t.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      go = $t(tl),
      Ci = ot({}, tl, { view: 0, detail: 0 }),
      hg = $t(Ci),
      rc,
      sc,
      Ga,
      vo = ot({}, Ci, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Ir,
        button: 0,
        buttons: 0,
        relatedTarget: function (t) {
          return t.relatedTarget === void 0
            ? t.fromElement === t.srcElement
              ? t.toElement
              : t.fromElement
            : t.relatedTarget;
        },
        movementX: function (t) {
          return "movementX" in t
            ? t.movementX
            : (t !== Ga &&
                (Ga && t.type === "mousemove"
                  ? ((rc = t.screenX - Ga.screenX),
                    (sc = t.screenY - Ga.screenY))
                  : (sc = rc = 0),
                (Ga = t)),
              rc);
        },
        movementY: function (t) {
          return "movementY" in t ? t.movementY : sc;
        },
      }),
      td = $t(vo),
      gg = ot({}, vo, { dataTransfer: 0 }),
      vg = $t(gg),
      bg = ot({}, Ci, { relatedTarget: 0 }),
      fc = $t(bg),
      yg = ot({}, tl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      xg = $t(yg),
      Sg = ot({}, tl, {
        clipboardData: function (t) {
          return "clipboardData" in t ? t.clipboardData : window.clipboardData;
        },
      }),
      zg = $t(Sg),
      Tg = ot({}, tl, { data: 0 }),
      ed = $t(Tg),
      Eg = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      Mg = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      Ng = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function wg(t) {
      var e = this.nativeEvent;
      return e.getModifierState
        ? e.getModifierState(t)
        : (t = Ng[t])
          ? !!e[t]
          : !1;
    }
    function Ir() {
      return wg;
    }
    var Ag = ot({}, Ci, {
        key: function (t) {
          if (t.key) {
            var e = Eg[t.key] || t.key;
            if (e !== "Unidentified") return e;
          }
          return t.type === "keypress"
            ? ((t = zu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
            : t.type === "keydown" || t.type === "keyup"
              ? Mg[t.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Ir,
        charCode: function (t) {
          return t.type === "keypress" ? zu(t) : 0;
        },
        keyCode: function (t) {
          return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
        },
        which: function (t) {
          return t.type === "keypress"
            ? zu(t)
            : t.type === "keydown" || t.type === "keyup"
              ? t.keyCode
              : 0;
        },
      }),
      Og = $t(Ag),
      Cg = ot({}, vo, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      nd = $t(Cg),
      _g = ot({}, tl, { submitter: 0 }),
      Dg = $t(_g),
      Rg = ot({}, Ci, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Ir,
      }),
      Ug = $t(Rg),
      Hg = ot({}, tl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      qg = $t(Hg),
      Bg = ot({}, vo, {
        deltaX: function (t) {
          return "deltaX" in t
            ? t.deltaX
            : "wheelDeltaX" in t
              ? -t.wheelDeltaX
              : 0;
        },
        deltaY: function (t) {
          return "deltaY" in t
            ? t.deltaY
            : "wheelDeltaY" in t
              ? -t.wheelDeltaY
              : "wheelDelta" in t
                ? -t.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      Yg = $t(Bg),
      jg = ot({}, tl, { newState: 0, oldState: 0, source: 0 }),
      Gg = $t(jg),
      Lg = [9, 13, 27, 32],
      Pr = mn && "CompositionEvent" in window,
      Fa = null;
    mn && "documentMode" in document && (Fa = document.documentMode);
    var Vg = mn && "TextEvent" in window && !Fa,
      Im = mn && (!Pr || (Fa && 8 < Fa && 11 >= Fa)),
      ld = " ",
      ad = !1;
    function Pm(t, e) {
      switch (t) {
        case "keyup":
          return Lg.indexOf(e.keyCode) !== -1;
        case "keydown":
          return e.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function t0(t) {
      return (
        (t = t.detail),
        typeof t == "object" && "data" in t ? t.data : null
      );
    }
    var Jl = !1;
    function Xg(t, e) {
      switch (t) {
        case "compositionend":
          return t0(e);
        case "keypress":
          return e.which !== 32 ? null : ((ad = !0), ld);
        case "textInput":
          return ((t = e.data), t === ld && ad ? null : t);
        default:
          return null;
      }
    }
    function Qg(t, e) {
      if (Jl)
        return t === "compositionend" || (!Pr && Pm(t, e))
          ? ((t = Wm()), (Su = Wr = Un = null), (Jl = !1), t)
          : null;
      switch (t) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(e.ctrlKey || e.altKey || e.metaKey) ||
            (e.ctrlKey && e.altKey)
          ) {
            if (e.char && 1 < e.char.length) return e.char;
            if (e.which) return String.fromCharCode(e.which);
          }
          return null;
        case "compositionend":
          return Im && e.locale !== "ko" ? null : e.data;
        default:
          return null;
      }
    }
    var Zg = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function id(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return e === "input" ? !!Zg[t.type] : e === "textarea";
    }
    function e0(t, e, n, l) {
      (Kl ? (aa ? aa.push(l) : (aa = [l])) : (Kl = l),
        (e = so(e, "onChange")),
        0 < e.length &&
          ((n = new go("onChange", "change", null, n, l)),
          t.push({ event: n, listeners: e })));
    }
    var Wa = null,
      fi = null;
    function kg(t) {
      Fp(t, 0);
    }
    function bo(t) {
      var e = Ka(t);
      if (Zm(e)) return t;
    }
    function ud(t, e) {
      if (t === "change") return e;
    }
    var n0 = !1;
    mn &&
      (mn
        ? ((iu = "oninput" in document),
          iu ||
            ((dc = document.createElement("div")),
            dc.setAttribute("oninput", "return;"),
            (iu = typeof dc.oninput == "function")),
          (au = iu))
        : (au = !1),
      (n0 = au && (!document.documentMode || 9 < document.documentMode)));
    var au, iu, dc;
    function od() {
      Wa && (Wa.detachEvent("onpropertychange", l0), (fi = Wa = null));
    }
    function l0(t) {
      if (t.propertyName === "value" && bo(fi)) {
        var e = [];
        (e0(e, fi, t, Fr(t)), Fm(kg, e));
      }
    }
    function Kg(t, e, n) {
      t === "focusin"
        ? (od(), (Wa = e), (fi = n), Wa.attachEvent("onpropertychange", l0))
        : t === "focusout" && od();
    }
    function Jg(t) {
      if (t === "selectionchange" || t === "keyup" || t === "keydown")
        return bo(fi);
    }
    function $g(t, e) {
      if (t === "click") return bo(e);
    }
    function Fg(t, e) {
      if (t === "input" || t === "change") return bo(e);
    }
    function Wg(t, e) {
      return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
    }
    var ge = typeof Object.is == "function" ? Object.is : Wg;
    function di(t, e) {
      if (ge(t, e)) return !0;
      if (
        typeof t != "object" ||
        t === null ||
        typeof e != "object" ||
        e === null
      )
        return !1;
      var n = Object.keys(t),
        l = Object.keys(e);
      if (n.length !== l.length) return !1;
      for (l = 0; l < n.length; l++) {
        var a = n[l];
        if (!Xc.call(e, a) || !ge(t[a], e[a])) return !1;
      }
      return !0;
    }
    function Jc(t) {
      if (
        ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
      )
        return null;
      try {
        return t.activeElement || t.body;
      } catch {
        return t.body;
      }
    }
    function cd(t) {
      for (; t && t.firstChild; ) t = t.firstChild;
      return t;
    }
    function rd(t, e) {
      var n = cd(t);
      t = 0;
      for (var l; n; ) {
        if (n.nodeType === 3) {
          if (((l = t + n.textContent.length), t <= e && l >= e))
            return { node: n, offset: e - t };
          t = l;
        }
        t: {
          for (; n; ) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break t;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = cd(n);
      }
    }
    function a0(t, e) {
      return t && e
        ? t === e
          ? !0
          : t && t.nodeType === 3
            ? !1
            : e && e.nodeType === 3
              ? a0(t, e.parentNode)
              : "contains" in t
                ? t.contains(e)
                : t.compareDocumentPosition
                  ? !!(t.compareDocumentPosition(e) & 16)
                  : !1
        : !1;
    }
    function i0(t) {
      t =
        t != null &&
        t.ownerDocument != null &&
        t.ownerDocument.defaultView != null
          ? t.ownerDocument.defaultView
          : window;
      for (var e = Jc(t.document); e instanceof t.HTMLIFrameElement; ) {
        try {
          var n = typeof e.contentWindow.location.href == "string";
        } catch {
          n = !1;
        }
        if (n) t = e.contentWindow;
        else break;
        e = Jc(t.document);
      }
      return e;
    }
    function ts(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return (
        e &&
        ((e === "input" &&
          (t.type === "text" ||
            t.type === "search" ||
            t.type === "tel" ||
            t.type === "url" ||
            t.type === "password")) ||
          e === "textarea" ||
          t.contentEditable === "true")
      );
    }
    var Ig = mn && "documentMode" in document && 11 >= document.documentMode,
      $l = null,
      $c = null,
      Ia = null,
      Fc = !1;
    function sd(t, e, n) {
      var l =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      Fc ||
        $l == null ||
        $l !== Jc(l) ||
        ((l = $l),
        "selectionStart" in l && ts(l)
          ? (l = { start: l.selectionStart, end: l.selectionEnd })
          : ((l = (
              (l.ownerDocument && l.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (l = {
              anchorNode: l.anchorNode,
              anchorOffset: l.anchorOffset,
              focusNode: l.focusNode,
              focusOffset: l.focusOffset,
            })),
        (Ia && di(Ia, l)) ||
          ((Ia = l),
          (l = so($c, "onSelect")),
          0 < l.length &&
            ((e = new go("onSelect", "select", null, e, n)),
            t.push({ event: e, listeners: l }),
            (e.target = $l))));
    }
    function ul(t, e) {
      var n = {};
      return (
        (n[t.toLowerCase()] = e.toLowerCase()),
        (n["Webkit" + t] = "webkit" + e),
        (n["Moz" + t] = "moz" + e),
        n
      );
    }
    var Fl = {
        animationend: ul("Animation", "AnimationEnd"),
        animationiteration: ul("Animation", "AnimationIteration"),
        animationstart: ul("Animation", "AnimationStart"),
        transitionrun: ul("Transition", "TransitionRun"),
        transitionstart: ul("Transition", "TransitionStart"),
        transitioncancel: ul("Transition", "TransitionCancel"),
        transitionend: ul("Transition", "TransitionEnd"),
      },
      mc = {},
      u0 = {};
    mn &&
      ((u0 = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Fl.animationend.animation,
        delete Fl.animationiteration.animation,
        delete Fl.animationstart.animation),
      "TransitionEvent" in window || delete Fl.transitionend.transition);
    function Al(t) {
      if (mc[t]) return mc[t];
      if (!Fl[t]) return t;
      var e = Fl[t],
        n;
      for (n in e) if (e.hasOwnProperty(n) && n in u0) return (mc[t] = e[n]);
      return t;
    }
    var o0 = Al("animationend"),
      c0 = Al("animationiteration"),
      r0 = Al("animationstart"),
      Pg = Al("transitionrun"),
      tv = Al("transitionstart"),
      ev = Al("transitioncancel"),
      s0 = Al("transitionend"),
      f0 = new Map(),
      Wc =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    Wc.push("scrollEnd");
    function Re(t, e) {
      (f0.set(t, e), wl(e, [t]));
    }
    var nv = 0;
    function pn(t, e) {
      if (t.name != null && t.name !== "auto") return t.name;
      if (e.autoName !== null) return e.autoName;
      t = De.identifierPrefix;
      var n = nv++;
      return ((t = "_" + t + "t_" + n.toString(32) + "_"), (e.autoName = t));
    }
    function fd(t) {
      if (t == null || typeof t == "string") return t;
      var e = null,
        n = fa;
      if (n !== null)
        for (var l = 0; l < n.length; l++) {
          var a = t[n[l]];
          if (a != null) {
            if (a === "none") return "none";
            e = e == null ? a : e + (" " + a);
          }
        }
      return e ?? t.default;
    }
    function xn(t, e) {
      return (
        (t = fd(t)),
        (e = fd(e)),
        e == null ? (t === "auto" ? null : t) : e === "auto" ? null : e
      );
    }
    var Xu =
        typeof reportError == "function"
          ? reportError
          : function (t) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var e = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof t == "object" &&
                    t !== null &&
                    typeof t.message == "string"
                      ? String(t.message)
                      : String(t),
                  error: t,
                });
                if (!window.dispatchEvent(e)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", t);
                return;
              }
              console.error(t);
            },
      xe = [],
      Wl = 0,
      es = 0;
    function yo() {
      for (var t = Wl, e = (es = Wl = 0); e < t; ) {
        var n = xe[e];
        xe[e++] = null;
        var l = xe[e];
        xe[e++] = null;
        var a = xe[e];
        xe[e++] = null;
        var i = xe[e];
        if (((xe[e++] = null), l !== null && a !== null)) {
          var u = l.pending;
          (u === null ? (a.next = a) : ((a.next = u.next), (u.next = a)),
            (l.pending = a));
        }
        i !== 0 && d0(n, a, i);
      }
    }
    function xo(t, e, n, l) {
      ((xe[Wl++] = t),
        (xe[Wl++] = e),
        (xe[Wl++] = n),
        (xe[Wl++] = l),
        (es |= l),
        (t.lanes |= l),
        (t = t.alternate),
        t !== null && (t.lanes |= l));
    }
    function ns(t, e, n, l) {
      return (xo(t, e, n, l), Qu(t));
    }
    function Ol(t, e) {
      return (xo(t, null, null, e), Qu(t));
    }
    function d0(t, e, n) {
      t.lanes |= n;
      var l = t.alternate;
      l !== null && (l.lanes |= n);
      for (var a = !1, i = t.return; i !== null; )
        ((i.childLanes |= n),
          (l = i.alternate),
          l !== null && (l.childLanes |= n),
          i.tag === 22 &&
            ((t = i.stateNode), t === null || t._visibility & 1 || (a = !0)),
          (t = i),
          (i = i.return));
      return t.tag === 3
        ? ((i = t.stateNode),
          a &&
            e !== null &&
            ((a = 31 - pe(n)),
            (t = i.hiddenUpdates),
            (l = t[a]),
            l === null ? (t[a] = [e]) : l.push(e),
            (e.lane = n | 536870912)),
          i)
        : null;
    }
    function Qu(t) {
      if (50 < ci) throw ((ci = 0), (Du = null), Error(N(185)));
      for (var e = t.return; e !== null; ) ((t = e), (e = t.return));
      return t.tag === 3 ? t.stateNode : null;
    }
    var Il = {};
    function lv(t, e, n, l) {
      ((this.tag = t),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = e),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = l),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function le(t, e, n, l) {
      return new lv(t, e, n, l);
    }
    function ls(t) {
      return ((t = t.prototype), !(!t || !t.isReactComponent));
    }
    function fn(t, e) {
      var n = t.alternate;
      return (
        n === null
          ? ((n = le(t.tag, e, t.key, t.mode)),
            (n.elementType = t.elementType),
            (n.type = t.type),
            (n.stateNode = t.stateNode),
            (n.alternate = t),
            (t.alternate = n))
          : ((n.pendingProps = e),
            (n.type = t.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = t.flags & 1206910976),
        (n.childLanes = t.childLanes),
        (n.lanes = t.lanes),
        (n.child = t.child),
        (n.memoizedProps = t.memoizedProps),
        (n.memoizedState = t.memoizedState),
        (n.updateQueue = t.updateQueue),
        (e = t.dependencies),
        (n.dependencies =
          e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
        (n.sibling = t.sibling),
        (n.index = t.index),
        (n.ref = t.ref),
        (n.refCleanup = t.refCleanup),
        n
      );
    }
    function m0(t, e) {
      t.flags &= 1206910978;
      var n = t.alternate;
      return (
        n === null
          ? ((t.childLanes = 0),
            (t.lanes = e),
            (t.child = null),
            (t.subtreeFlags = 0),
            (t.memoizedProps = null),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.dependencies = null),
            (t.stateNode = null))
          : ((t.childLanes = n.childLanes),
            (t.lanes = n.lanes),
            (t.child = n.child),
            (t.subtreeFlags = 0),
            (t.deletions = null),
            (t.memoizedProps = n.memoizedProps),
            (t.memoizedState = n.memoizedState),
            (t.updateQueue = n.updateQueue),
            (t.type = n.type),
            (e = n.dependencies),
            (t.dependencies =
              e === null
                ? null
                : { lanes: e.lanes, firstContext: e.firstContext })),
        t
      );
    }
    function Tu(t, e, n, l, a, i) {
      var u = 0;
      if (((l = t), typeof l == "function")) ls(l) && (u = 1);
      else if (typeof l == "string")
        u = Ob(t, n, $e.current)
          ? 26
          : t === "html" || t === "head" || t === "body"
            ? 27
            : 5;
      else
        t: switch (l) {
          case Yc:
            return (
              (t = le(31, n, e, a)),
              (t.elementType = Yc),
              (t.lanes = i),
              t
            );
          case Zl:
            return pl(n.children, a, i, e);
          case Cm:
            ((u = 8), (a |= 24));
            break;
          case Hc:
            return (
              (t = le(12, n, e, a | 2)),
              (t.elementType = Hc),
              (t.lanes = i),
              t
            );
          case qc:
            return (
              (t = le(13, n, e, a)),
              (t.elementType = qc),
              (t.lanes = i),
              t
            );
          case Bc:
            return (
              (t = le(19, n, e, a)),
              (t.elementType = Bc),
              (t.lanes = i),
              t
            );
          case Qh:
          case jc:
            return (
              (t = a | 32),
              (t = le(30, n, e, t)),
              (t.elementType = jc),
              (t.lanes = i),
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              t
            );
          default:
            if (typeof l == "object" && l !== null)
              switch (l.$$typeof) {
                case Ze:
                  u = 10;
                  break t;
                case _m:
                  u = 9;
                  break t;
                case Qr:
                  u = 11;
                  break t;
                case Zr:
                  u = 14;
                  break t;
                case Cn:
                  ((u = 16), (l = null));
                  break t;
              }
            ((u = 29),
              (n = Error(N(130, t === null ? "null" : typeof t, ""))),
              (l = null));
        }
      return (
        (e = le(u, n, e, a)),
        (e.elementType = t),
        (e.type = l),
        (e.lanes = i),
        e
      );
    }
    function pl(t, e, n, l) {
      return ((t = le(7, t, l, e)), (t.lanes = n), t);
    }
    function pc(t, e, n) {
      return ((t = le(6, t, null, e)), (t.lanes = n), t);
    }
    function p0(t) {
      var e = le(18, null, null, 0);
      return ((e.stateNode = t), e);
    }
    function hc(t, e, n) {
      return (
        (e = le(4, t.children !== null ? t.children : [], t.key, e)),
        (e.lanes = n),
        (e.stateNode = {
          containerInfo: t.containerInfo,
          pendingChildren: null,
          implementation: t.implementation,
        }),
        e
      );
    }
    var dd = new WeakMap();
    function Ee(t, e) {
      if (typeof t == "object" && t !== null) {
        var n = dd.get(t);
        return n !== void 0
          ? n
          : ((e = { value: t, source: e, stack: Qf(e) }), dd.set(t, e), e);
      }
      return { value: t, source: e, stack: Qf(e) };
    }
    var Pl = [],
      ta = 0,
      Zu = null,
      mi = 0,
      Se = [],
      ze = 0,
      $n = null,
      Ke = 1,
      Je = "";
    function rn(t, e) {
      ((Pl[ta++] = mi), (Pl[ta++] = Zu), (Zu = t), (mi = e));
    }
    function h0(t, e, n) {
      ((Se[ze++] = Ke), (Se[ze++] = Je), (Se[ze++] = $n), ($n = t));
      var l = Ke;
      t = Je;
      var a = 32 - pe(l) - 1;
      ((l &= ~(1 << a)), (n += 1));
      var i = 32 - pe(e) + a;
      if (30 < i) {
        var u = a - (a % 5);
        ((i = (l & ((1 << u) - 1)).toString(32)),
          (l >>= u),
          (a -= u),
          (Ke = (1 << (32 - pe(e) + a)) | (n << a) | l),
          (Je = i + t));
      } else ((Ke = (1 << i) | (n << a) | l), (Je = t));
    }
    function So(t) {
      t.return !== null && (rn(t, 1), h0(t, 1, 0));
    }
    function as(t) {
      for (; t === Zu; )
        ((Zu = Pl[--ta]), (Pl[ta] = null), (mi = Pl[--ta]), (Pl[ta] = null));
      for (; t === $n; )
        (($n = Se[--ze]),
          (Se[ze] = null),
          (Je = Se[--ze]),
          (Se[ze] = null),
          (Ke = Se[--ze]),
          (Se[ze] = null));
    }
    function g0(t, e) {
      ((Se[ze++] = Ke),
        (Se[ze++] = Je),
        (Se[ze++] = $n),
        (Ke = e.id),
        (Je = e.overflow),
        ($n = t));
    }
    var _t = null,
      st = null,
      V = !1,
      Gn = null,
      Me = !1,
      Ic = Error(N(519));
    function Fn(t) {
      var e = Error(
        N(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (pi(Ee(e, t)), Ic);
    }
    function md(t) {
      var e = t.stateNode,
        n = t.type,
        l = t.memoizedProps;
      switch (((e[Rt] = t), (e[ue] = l), n)) {
        case "dialog":
          (Q("cancel", e), Q("close", e));
          break;
        case "iframe":
        case "object":
        case "embed":
          Q("load", e);
          break;
        case "video":
        case "audio":
          for (n = 0; n < bi.length; n++) Q(bi[n], e);
          break;
        case "source":
          Q("error", e);
          break;
        case "img":
        case "image":
        case "link":
          (Q("error", e), Q("load", e));
          break;
        case "details":
          Q("toggle", e);
          break;
        case "input":
          (Q("invalid", e),
            km(
              e,
              l.value,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
              !0,
            ));
          break;
        case "select":
          Q("invalid", e);
          break;
        case "textarea":
          (Q("invalid", e), Jm(e, l.value, l.defaultValue, l.children));
      }
      ((n = l.children),
        (typeof n != "string" &&
          typeof n != "number" &&
          typeof n != "bigint") ||
        e.textContent === "" + n ||
        l.suppressHydrationWarning === !0 ||
        Ip(e.textContent, n)
          ? (l.popover != null && (Q("beforetoggle", e), Q("toggle", e)),
            l.onScroll != null && Q("scroll", e),
            l.onScrollEnd != null && Q("scrollend", e),
            l.onClick != null && (e.onclick = ke),
            (e = !0))
          : (e = !1),
        e || Fn(t, !0));
    }
    function ku(t) {
      for (_t = t.return; _t; )
        switch (_t.tag) {
          case 5:
          case 31:
          case 13:
            Me = !1;
            return;
          case 27:
          case 3:
            Me = !0;
            return;
          default:
            _t = _t.return;
        }
    }
    function jl(t) {
      if (t !== _t) return !1;
      if (!V) return (ku(t), (V = !0), !1);
      var e = t.tag,
        n;
      if (
        ((n = e !== 3 && e !== 27) &&
          ((n = e === 5) &&
            ((n = t.type),
            (n =
              !(n !== "form" && n !== "button") ||
              qr(t.type, t.memoizedProps))),
          (n = !n)),
        n && st && Fn(t),
        ku(t),
        e === 13)
      ) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(N(317));
        st = rm(t);
      } else if (e === 31) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(N(317));
        st = rm(t);
      } else
        e === 27
          ? ((e = st),
            el(t.type) ? ((t = Gr), (Gr = null), (st = t)) : (st = e))
          : (st = _t ? Ne(t.stateNode.nextSibling) : null);
      return !0;
    }
    function bl() {
      ((st = _t = null), (V = !1));
    }
    function gc() {
      var t = Gn;
      return (
        t !== null &&
          (ee === null ? (ee = t) : ee.push.apply(ee, t), (Gn = null)),
        t
      );
    }
    function pi(t) {
      Gn === null ? (Gn = [t]) : Gn.push(t);
    }
    var Pc = Ie(null),
      Cl = null,
      sn = null;
    function Hn(t, e, n) {
      (ft(Pc, e._currentValue), (e._currentValue = n));
    }
    function dn(t) {
      ((t._currentValue = Pc.current), Ht(Pc));
    }
    function Eu(t, e, n) {
      for (; t !== null; ) {
        var l = t.alternate;
        if (
          ((t.childLanes & e) !== e
            ? ((t.childLanes |= e), l !== null && (l.childLanes |= e))
            : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e),
          t === n)
        )
          break;
        t = t.return;
      }
    }
    function tr(t, e, n, l) {
      var a = t.child;
      for (a !== null && (a.return = t); a !== null; ) {
        var i = a.dependencies;
        if (i !== null) {
          var u = a.child;
          i = i.firstContext;
          t: for (; i !== null; ) {
            var o = i;
            i = a;
            for (var f = 0; f < e.length; f++)
              if (o.context === e[f]) {
                ((i.lanes |= n),
                  (o = i.alternate),
                  o !== null && (o.lanes |= n),
                  Eu(i.return, n, t),
                  l || (u = null));
                break t;
              }
            i = o.next;
          }
        } else if (a.tag === 18) {
          if (((u = a.return), u === null)) throw Error(N(341));
          ((u.lanes |= n),
            (i = u.alternate),
            i !== null && (i.lanes |= n),
            Eu(u, n, t),
            (u = null));
        } else
          a.tag === 13 &&
          a.memoizedState !== null &&
          a.memoizedState.dehydrated === null
            ? ((a.lanes |= n),
              (u = a.alternate),
              u !== null && (u.lanes |= n),
              Eu(a.return, n, t),
              (u = a.child),
              (u = u !== null ? u.sibling : null))
            : (u = a.child);
        if (u !== null) u.return = a;
        else
          for (u = a; u !== null; ) {
            if (u === t) {
              u = null;
              break;
            }
            if (((a = u.sibling), a !== null)) {
              ((a.return = u.return), (u = a));
              break;
            }
            u = u.return;
          }
        a = u;
      }
    }
    function yl(t, e, n, l) {
      t = null;
      for (var a = e, i = !1; a !== null; ) {
        if (!i) {
          if ((a.flags & 524288) !== 0) i = !0;
          else if ((a.flags & 262144) !== 0) break;
        }
        if (a.tag === 10) {
          var u = a.alternate;
          if (u === null) throw Error(N(387));
          if (((u = u.memoizedProps), u !== null)) {
            var o = a.type;
            ge(a.pendingProps.value, u.value) ||
              (t !== null ? t.push(o) : (t = [o]));
          }
        } else if (a === Yu.current) {
          if (((u = a.alternate), u === null)) throw Error(N(387));
          u.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
            (t !== null ? t.push(za) : (t = [za]));
        }
        a = a.return;
      }
      return (t !== null && tr(e, t, n, l), (e.flags |= 262144), t !== null);
    }
    function Ku(t) {
      for (t = t.firstContext; t !== null; ) {
        if (!ge(t.context._currentValue, t.memoizedValue)) return !0;
        t = t.next;
      }
      return !1;
    }
    function xl(t) {
      ((Cl = t),
        (sn = null),
        (t = t.dependencies),
        t !== null && (t.firstContext = null));
    }
    function Ut(t) {
      return v0(Cl, t);
    }
    function uu(t, e) {
      return (Cl === null && xl(t), v0(t, e));
    }
    function v0(t, e) {
      var n = e._currentValue;
      if (((e = { context: e, memoizedValue: n, next: null }), sn === null)) {
        if (t === null) throw Error(N(308));
        ((sn = e),
          (t.dependencies = { lanes: 0, firstContext: e }),
          (t.flags |= 524288));
      } else sn = sn.next = e;
      return n;
    }
    var av =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var t = [],
                e = (this.signal = {
                  aborted: !1,
                  addEventListener: function (n, l) {
                    t.push(l);
                  },
                });
              this.abort = function () {
                ((e.aborted = !0),
                  t.forEach(function (n) {
                    return n();
                  }));
              };
            },
      iv = wt.unstable_scheduleCallback,
      uv = wt.unstable_NormalPriority,
      zt = {
        $$typeof: Ze,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function is() {
      return { controller: new av(), data: new Map(), refCount: 0 };
    }
    function _i(t) {
      (t.refCount--,
        t.refCount === 0 &&
          iv(uv, function () {
            t.controller.abort();
          }));
    }
    function pd(t, e) {
      if ((t.pendingLanes & 4194048) !== 0) {
        var n = t.transitionTypes;
        for (
          n === null && (n = t.transitionTypes = []), t = 0;
          t < e.length;
          t++
        ) {
          var l = e[t];
          n.indexOf(l) === -1 && n.push(l);
        }
      }
    }
    var Ja = null;
    function ov(t) {
      var e = t.transitionTypes;
      return ((t.transitionTypes = null), e);
    }
    var Pa = null,
      er = 0,
      Sl = 0,
      ia = null;
    function cv(t, e) {
      if (Pa === null) {
        var n = (Pa = []);
        ((er = 0),
          (Sl = Rs()),
          (ia = {
            status: "pending",
            value: void 0,
            then: function (l) {
              n.push(l);
            },
          }));
      }
      return (er++, e.then(hd, hd), e);
    }
    function hd() {
      if (--er === 0 && ((Ja = null), Pa !== null)) {
        ia !== null && (ia.status = "fulfilled");
        var t = Pa;
        ((Pa = null), (Sl = 0), (ia = null));
        for (var e = 0; e < t.length; e++) (0, t[e])();
      }
    }
    function rv(t, e) {
      var n = [],
        l = {
          status: "pending",
          value: null,
          reason: null,
          then: function (a) {
            n.push(a);
          },
        };
      return (
        t.then(
          function () {
            ((l.status = "fulfilled"), (l.value = e));
            for (var a = 0; a < n.length; a++) (0, n[a])(e);
          },
          function (a) {
            for (l.status = "rejected", l.reason = a, a = 0; a < n.length; a++)
              (0, n[a])(void 0);
          },
        ),
        l
      );
    }
    var gd = B.S;
    B.S = function (t, e) {
      if (
        ((Hp = de()),
        typeof e == "object" &&
          e !== null &&
          typeof e.then == "function" &&
          cv(t, e),
        Ja !== null)
      )
        for (var n = ya; n !== null; ) (pd(n, Ja), (n = n.next));
      if (((n = t.types), n !== null)) {
        for (var l = ya; l !== null; ) (pd(l, n), (l = l.next));
        if (Sl !== 0) {
          ((l = Ja), l === null && (l = Ja = []));
          for (var a = 0; a < n.length; a++) {
            var i = n[a];
            l.indexOf(i) === -1 && l.push(i);
          }
        }
      }
      gd !== null && gd(t, e);
    };
    var hl = Ie(null);
    function us() {
      var t = hl.current;
      return t !== null ? t : ut.pooledCache;
    }
    function Mu(t, e) {
      e === null ? ft(hl, hl.current) : ft(hl, e.pool);
    }
    function b0() {
      var t = us();
      return t === null ? null : { parent: zt._currentValue, pool: t };
    }
    var wa = Error(N(460)),
      os = Error(N(474)),
      zo = Error(N(542)),
      Ju = { then: function () {} };
    function vd(t) {
      return ((t = t.status), t === "fulfilled" || t === "rejected");
    }
    function y0(t, e, n) {
      switch (
        ((n = t[n]),
        n === void 0 ? t.push(e) : n !== e && (e.then(ke, ke), (e = n)),
        e.status)
      ) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw (
            (t = e.reason),
            yd(t),
            t === void 0 && !("reason" in e) ? Error(N(600)) : t
          );
        default:
          if (typeof e.status == "string") e.then(ke, ke);
          else {
            if (((t = ut), t !== null && 100 < t.shellSuspendCounter))
              throw Error(N(482));
            ((t = e),
              (t.status = "pending"),
              t.then(
                function (l) {
                  if (e.status === "pending") {
                    var a = e;
                    ((a.status = "fulfilled"), (a.value = l));
                  }
                },
                function (l) {
                  if (e.status === "pending") {
                    var a = e;
                    ((a.status = "rejected"), (a.reason = l));
                  }
                },
              ));
          }
          switch (e.status) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw ((t = e.reason), yd(t), t);
          }
          throw ((gl = e), wa);
      }
    }
    function rl(t) {
      try {
        var e = t._init;
        return e(t._payload);
      } catch (n) {
        throw n !== null && typeof n == "object" && typeof n.then == "function"
          ? ((gl = n), wa)
          : n;
      }
    }
    var gl = null;
    function bd() {
      if (gl === null) throw Error(N(459));
      var t = gl;
      return ((gl = null), t);
    }
    function yd(t) {
      if (t === wa || t === zo) throw Error(N(483));
    }
    var ua = null,
      hi = 0;
    function ou(t) {
      var e = hi;
      return ((hi += 1), ua === null && (ua = []), y0(ua, t, e));
    }
    function wn(t, e) {
      ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
    }
    function cu(t, e) {
      throw e.$$typeof === Xh
        ? Error(N(525))
        : ((t = Object.prototype.toString.call(e)),
          Error(
            N(
              31,
              t === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : t,
            ),
          ));
    }
    function x0(t) {
      function e(v, c) {
        if (t) {
          var p = v.deletions;
          p === null ? ((v.deletions = [c]), (v.flags |= 16)) : p.push(c);
        }
      }
      function n(v, c) {
        if (!t) return null;
        for (; c !== null; ) (e(v, c), (c = c.sibling));
        return null;
      }
      function l(v) {
        for (var c = new Map(); v !== null; )
          (v.key === null ? c.set(v.index, v) : c.set(v.key, v),
            (v = v.sibling));
        return c;
      }
      function a(v, c) {
        return ((v = fn(v, c)), (v.index = 0), (v.sibling = null), v);
      }
      function i(v, c, p) {
        return (
          (v.index = p),
          t
            ? ((p = v.alternate),
              p !== null
                ? ((p = p.index), p < c ? ((v.flags |= 2), c) : p)
                : ((v.flags |= 134217730), c))
            : ((v.flags |= 1048576), c)
        );
      }
      function u(v) {
        return (t && v.alternate === null && (v.flags |= 134217730), v);
      }
      function o(v, c, p, b) {
        return c === null || c.tag !== 6
          ? ((c = pc(p, v.mode, b)), (c.return = v), c)
          : ((c = a(c, p)), (c.return = v), c);
      }
      function f(v, c, p, b) {
        var z = p.type;
        return z === Zl
          ? ((v = r(v, c, p.props.children, b, p.key)), wn(v, p), v)
          : c !== null &&
              (c.elementType === z ||
                (typeof z == "object" &&
                  z !== null &&
                  z.$$typeof === Cn &&
                  rl(z) === c.type))
            ? ((c = a(c, p.props)), wn(c, p), (c.return = v), c)
            : ((c = Tu(p.type, p.key, p.props, null, v.mode, b)),
              wn(c, p),
              (c.return = v),
              c);
      }
      function h(v, c, p, b) {
        return c === null ||
          c.tag !== 4 ||
          c.stateNode.containerInfo !== p.containerInfo ||
          c.stateNode.implementation !== p.implementation
          ? ((c = hc(p, v.mode, b)), (c.return = v), c)
          : ((c = a(c, p.children || [])), (c.return = v), c);
      }
      function r(v, c, p, b, z) {
        return c === null || c.tag !== 7
          ? ((c = pl(p, v.mode, b, z)), (c.return = v), c)
          : ((c = a(c, p)), (c.return = v), c);
      }
      function s(v, c, p) {
        if (
          (typeof c == "string" && c !== "") ||
          typeof c == "number" ||
          typeof c == "bigint"
        )
          return ((c = pc("" + c, v.mode, p)), (c.return = v), c);
        if (typeof c == "object" && c !== null) {
          switch (c.$$typeof) {
            case Ii:
              return (
                (p = Tu(c.type, c.key, c.props, null, v.mode, p)),
                wn(p, c),
                (p.return = v),
                p
              );
            case Za:
              return ((c = hc(c, v.mode, p)), (c.return = v), c);
            case Cn:
              return ((c = rl(c)), s(v, c, p));
          }
          if (ka(c) || ja(c))
            return ((c = pl(c, v.mode, p, null)), (c.return = v), c);
          if (typeof c.then == "function") return s(v, ou(c), p);
          if (c.$$typeof === Ze) return s(v, uu(v, c), p);
          cu(v, c);
        }
        return null;
      }
      function m(v, c, p, b) {
        var z = c !== null ? c.key : null;
        if (
          (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
        )
          return z !== null ? null : o(v, c, "" + p, b);
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case Ii:
              return p.key === z ? f(v, c, p, b) : null;
            case Za:
              return p.key === z ? h(v, c, p, b) : null;
            case Cn:
              return ((p = rl(p)), m(v, c, p, b));
          }
          if (ka(p) || ja(p)) return z !== null ? null : r(v, c, p, b, null);
          if (typeof p.then == "function") return m(v, c, ou(p), b);
          if (p.$$typeof === Ze) return m(v, c, uu(v, p), b);
          cu(v, p);
        }
        return null;
      }
      function g(v, c, p, b, z) {
        if (
          (typeof b == "string" && b !== "") ||
          typeof b == "number" ||
          typeof b == "bigint"
        )
          return ((v = v.get(p) || null), o(c, v, "" + b, z));
        if (typeof b == "object" && b !== null) {
          switch (b.$$typeof) {
            case Ii:
              return (
                (v = v.get(b.key === null ? p : b.key) || null),
                f(c, v, b, z)
              );
            case Za:
              return (
                (v = v.get(b.key === null ? p : b.key) || null),
                h(c, v, b, z)
              );
            case Cn:
              return ((b = rl(b)), g(v, c, p, b, z));
          }
          if (ka(b) || ja(b))
            return ((v = v.get(p) || null), r(c, v, b, z, null));
          if (typeof b.then == "function") return g(v, c, p, ou(b), z);
          if (b.$$typeof === Ze) return g(v, c, p, uu(c, b), z);
          cu(c, b);
        }
        return null;
      }
      function S(v, c, p, b) {
        for (
          var z = null, w = null, O = c, x = (c = 0), A = null;
          O !== null && x < p.length;
          x++
        ) {
          O.index > x ? ((A = O), (O = null)) : (A = O.sibling);
          var E = m(v, O, p[x], b);
          if (E === null) {
            O === null && (O = A);
            break;
          }
          (t && O && E.alternate === null && e(v, O),
            (c = i(E, c, x)),
            w === null ? (z = E) : (w.sibling = E),
            (w = E),
            (O = A));
        }
        if (x === p.length) return (n(v, O), V && rn(v, x), z);
        if (O === null) {
          for (; x < p.length; x++)
            ((O = s(v, p[x], b)),
              O !== null &&
                ((c = i(O, c, x)),
                w === null ? (z = O) : (w.sibling = O),
                (w = O)));
          return (V && rn(v, x), z);
        }
        for (O = l(O); x < p.length; x++)
          ((A = g(O, v, x, p[x], b)),
            A !== null &&
              (t &&
                ((E = A.alternate),
                E !== null && O.delete(E.key === null ? x : E.key)),
              (c = i(A, c, x)),
              w === null ? (z = A) : (w.sibling = A),
              (w = A)));
        return (
          t &&
            O.forEach(function (_) {
              return e(v, _);
            }),
          V && rn(v, x),
          z
        );
      }
      function T(v, c, p, b) {
        if (p == null) throw Error(N(151));
        for (
          var z = null, w = null, O = c, x = (c = 0), A = null, E = p.next();
          O !== null && !E.done;
          x++, E = p.next()
        ) {
          O.index > x ? ((A = O), (O = null)) : (A = O.sibling);
          var _ = m(v, O, E.value, b);
          if (_ === null) {
            O === null && (O = A);
            break;
          }
          (t && O && _.alternate === null && e(v, O),
            (c = i(_, c, x)),
            w === null ? (z = _) : (w.sibling = _),
            (w = _),
            (O = A));
        }
        if (E.done) return (n(v, O), V && rn(v, x), z);
        if (O === null) {
          for (; !E.done; x++, E = p.next())
            ((E = s(v, E.value, b)),
              E !== null &&
                ((c = i(E, c, x)),
                w === null ? (z = E) : (w.sibling = E),
                (w = E)));
          return (V && rn(v, x), z);
        }
        for (O = l(O); !E.done; x++, E = p.next())
          ((E = g(O, v, x, E.value, b)),
            E !== null &&
              (t &&
                ((A = E.alternate),
                A !== null && O.delete(A.key === null ? x : A.key)),
              (c = i(E, c, x)),
              w === null ? (z = E) : (w.sibling = E),
              (w = E)));
        return (
          t &&
            O.forEach(function (U) {
              return e(v, U);
            }),
          V && rn(v, x),
          z
        );
      }
      function C(v, c, p, b) {
        if (
          (typeof p == "object" &&
            p !== null &&
            p.type === Zl &&
            p.key === null &&
            p.props.ref === void 0 &&
            (p = p.props.children),
          typeof p == "object" && p !== null)
        ) {
          switch (p.$$typeof) {
            case Ii:
              t: {
                for (var z = p.key; c !== null; ) {
                  if (c.key === z) {
                    if (((z = p.type), z === Zl)) {
                      if (c.tag === 7) {
                        (n(v, c.sibling),
                          (b = a(c, p.props.children)),
                          wn(b, p),
                          (b.return = v),
                          (v = b));
                        break t;
                      }
                    } else if (
                      c.elementType === z ||
                      (typeof z == "object" &&
                        z !== null &&
                        z.$$typeof === Cn &&
                        rl(z) === c.type)
                    ) {
                      (n(v, c.sibling),
                        (b = a(c, p.props)),
                        wn(b, p),
                        (b.return = v),
                        (v = b));
                      break t;
                    }
                    n(v, c);
                    break;
                  } else e(v, c);
                  c = c.sibling;
                }
                p.type === Zl
                  ? ((b = pl(p.props.children, v.mode, b, p.key)),
                    wn(b, p),
                    (b.return = v),
                    (v = b))
                  : ((b = Tu(p.type, p.key, p.props, null, v.mode, b)),
                    wn(b, p),
                    (b.return = v),
                    (v = b));
              }
              return u(v);
            case Za:
              t: {
                for (z = p.key; c !== null; ) {
                  if (c.key === z)
                    if (
                      c.tag === 4 &&
                      c.stateNode.containerInfo === p.containerInfo &&
                      c.stateNode.implementation === p.implementation
                    ) {
                      (n(v, c.sibling),
                        (b = a(c, p.children || [])),
                        (b.return = v),
                        (v = b));
                      break t;
                    } else {
                      n(v, c);
                      break;
                    }
                  else e(v, c);
                  c = c.sibling;
                }
                ((b = hc(p, v.mode, b)), (b.return = v), (v = b));
              }
              return u(v);
            case Cn:
              return ((p = rl(p)), C(v, c, p, b));
          }
          if (ka(p)) return S(v, c, p, b);
          if (ja(p)) {
            if (((z = ja(p)), typeof z != "function")) throw Error(N(150));
            return ((p = z.call(p)), T(v, c, p, b));
          }
          if (typeof p.then == "function") return C(v, c, ou(p), b);
          if (p.$$typeof === Ze) return C(v, c, uu(v, p), b);
          cu(v, p);
        }
        return (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
          ? ((p = "" + p),
            c !== null && c.tag === 6
              ? (n(v, c.sibling), (b = a(c, p)), (b.return = v), (v = b))
              : (n(v, c), (b = pc(p, v.mode, b)), (b.return = v), (v = b)),
            u(v))
          : n(v, c);
      }
      return function (v, c, p, b) {
        try {
          hi = 0;
          var z = C(v, c, p, b);
          return ((ua = null), z);
        } catch (O) {
          if (O === wa || O === zo) throw O;
          var w = le(29, O, null, v.mode);
          return ((w.lanes = b), (w.return = v), w);
        }
      };
    }
    var zl = x0(!0),
      S0 = x0(!1),
      _n = !1;
    function cs(t) {
      t.updateQueue = {
        baseState: t.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function nr(t, e) {
      ((t = t.updateQueue),
        e.updateQueue === t &&
          (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null,
          }));
    }
    function Ln(t) {
      return { lane: t, tag: 0, payload: null, callback: null, next: null };
    }
    function Vn(t, e, n) {
      var l = t.updateQueue;
      if (l === null) return null;
      if (((l = l.shared), ($ & 2) !== 0)) {
        var a = l.pending;
        return (
          a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
          (l.pending = e),
          (e = Qu(t)),
          d0(t, null, n),
          e
        );
      }
      return (xo(t, l, e, n), Qu(t));
    }
    function ti(t, e, n) {
      if (
        ((e = e.updateQueue),
        e !== null && ((e = e.shared), (n & 4194048) !== 0))
      ) {
        var l = e.lanes;
        ((l &= t.pendingLanes), (n |= l), (e.lanes = n), Ym(t, n));
      }
    }
    function vc(t, e) {
      var n = t.updateQueue,
        l = t.alternate;
      if (l !== null && ((l = l.updateQueue), n === l)) {
        var a = null,
          i = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var u = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null,
            };
            (i === null ? (a = i = u) : (i = i.next = u), (n = n.next));
          } while (n !== null);
          i === null ? (a = i = e) : (i = i.next = e);
        } else a = i = e;
        ((n = {
          baseState: l.baseState,
          firstBaseUpdate: a,
          lastBaseUpdate: i,
          shared: l.shared,
          callbacks: l.callbacks,
        }),
          (t.updateQueue = n));
        return;
      }
      ((t = n.lastBaseUpdate),
        t === null ? (n.firstBaseUpdate = e) : (t.next = e),
        (n.lastBaseUpdate = e));
    }
    var lr = !1;
    function ei() {
      if (lr) {
        var t = ia;
        if (t !== null) throw t;
      }
    }
    function ni(t, e, n, l) {
      lr = !1;
      var a = t.updateQueue;
      _n = !1;
      var i = a.firstBaseUpdate,
        u = a.lastBaseUpdate,
        o = a.shared.pending;
      if (o !== null) {
        a.shared.pending = null;
        var f = o,
          h = f.next;
        ((f.next = null), u === null ? (i = h) : (u.next = h), (u = f));
        var r = t.alternate;
        r !== null &&
          ((r = r.updateQueue),
          (o = r.lastBaseUpdate),
          o !== u &&
            (o === null ? (r.firstBaseUpdate = h) : (o.next = h),
            (r.lastBaseUpdate = f)));
      }
      if (i !== null) {
        var s = a.baseState;
        ((u = 0), (r = h = f = null), (o = i));
        do {
          var m = o.lane & -536870913,
            g = m !== o.lane;
          if (g ? (K & m) === m : (l & m) === m) {
            (m !== 0 && m === Sl && (lr = !0),
              r !== null &&
                (r = r.next =
                  {
                    lane: 0,
                    tag: o.tag,
                    payload: o.payload,
                    callback: null,
                    next: null,
                  }));
            t: {
              var S = t,
                T = o;
              m = e;
              var C = n;
              switch (T.tag) {
                case 1:
                  if (((S = T.payload), typeof S == "function")) {
                    s = S.call(C, s, m);
                    break t;
                  }
                  s = S;
                  break t;
                case 3:
                  S.flags = (S.flags & -65537) | 128;
                case 0:
                  if (
                    ((S = T.payload),
                    (m = typeof S == "function" ? S.call(C, s, m) : S),
                    m == null)
                  )
                    break t;
                  s = ot({}, s, m);
                  break t;
                case 2:
                  _n = !0;
              }
            }
            ((m = o.callback),
              m !== null &&
                ((t.flags |= 64),
                g && (t.flags |= 8192),
                (g = a.callbacks),
                g === null ? (a.callbacks = [m]) : g.push(m)));
          } else
            ((g = {
              lane: m,
              tag: o.tag,
              payload: o.payload,
              callback: o.callback,
              next: null,
            }),
              r === null ? ((h = r = g), (f = s)) : (r = r.next = g),
              (u |= m));
          if (((o = o.next), o === null)) {
            if (((o = a.shared.pending), o === null)) break;
            ((g = o),
              (o = g.next),
              (g.next = null),
              (a.lastBaseUpdate = g),
              (a.shared.pending = null));
          }
        } while (!0);
        (r === null && (f = s),
          (a.baseState = f),
          (a.firstBaseUpdate = h),
          (a.lastBaseUpdate = r),
          i === null && (a.shared.lanes = 0),
          (Pn |= u),
          (t.lanes = u),
          (t.memoizedState = s));
      }
    }
    function z0(t, e) {
      if (typeof t != "function") throw Error(N(191, t));
      t.call(e);
    }
    function T0(t, e) {
      var n = t.callbacks;
      if (n !== null)
        for (t.callbacks = null, t = 0; t < n.length; t++) z0(n[t], e);
    }
    var Wn = Ie(null),
      $u = Ie(0);
    function xd(t, e) {
      ((t = bn), ft($u, t), ft(Wn, e), (bn = t | e.baseLanes));
    }
    function ar() {
      (ft($u, bn), ft(Wn, Wn.current));
    }
    function rs() {
      ((bn = $u.current), Ht(Wn), Ht($u));
    }
    var Yt = Ie(null),
      Vt = null;
    function Xn(t) {
      var e = t.alternate;
      (ft(qt, qt.current & 1),
        ft(Yt, t),
        Vt === null &&
          (e === null || Wn.current !== null || e.memoizedState !== null) &&
          (Vt = t));
    }
    function ir(t) {
      (ft(qt, qt.current), ft(Yt, t), Vt === null && (Vt = t));
    }
    function E0(t) {
      t.tag === 22
        ? (ft(qt, qt.current), ft(Yt, t), Vt === null && (Vt = t))
        : Qn();
    }
    function Qn() {
      (ft(qt, qt.current), ft(Yt, Yt.current));
    }
    function re(t) {
      (Ht(Yt), Vt === t && (Vt = null), Ht(qt));
    }
    var qt = Ie(0);
    function gi(t, e) {
      (ft(Yt, Yt.current), ft(qt, e));
    }
    function ss(t) {
      (Ht(qt), Ht(Yt), Vt === t && (Vt = null));
    }
    function Fu(t) {
      for (var e = t; e !== null; ) {
        if (e.tag === 13) {
          var n = e.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || jr(n) || Bs(n)))
            return e;
        } else if (
          e.tag === 19 &&
          e.memoizedProps.revealOrder !== "independent"
        ) {
          if ((e.flags & 128) !== 0) return e;
        } else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return null;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
      return null;
    }
    var hn = 0,
      j = null,
      it = null,
      St = null,
      Wu = !1,
      oa = !1,
      Tl = !1,
      Iu = 0,
      vi = 0,
      ca = null,
      sv = 0;
    function gt() {
      throw Error(N(321));
    }
    function fs(t, e) {
      if (e === null) return !1;
      for (var n = 0; n < e.length && n < t.length; n++)
        if (!ge(t[n], e[n])) return !1;
      return !0;
    }
    function ds(t, e, n, l, a, i) {
      return (
        (hn = i),
        (j = e),
        (e.memoizedState = null),
        (e.updateQueue = null),
        (e.lanes = 0),
        (B.H = t === null || t.memoizedState === null ? ep : np),
        (Tl = !1),
        (i = n(l, a)),
        (Tl = !1),
        oa && (i = N0(e, n, l, a)),
        M0(t),
        i
      );
    }
    function M0(t) {
      B.H = Pu;
      var e = it !== null && it.next !== null;
      if (((hn = 0), (St = it = j = null), (Wu = !1), (vi = 0), (ca = null), e))
        throw Error(N(300));
      t === null ||
        Tt ||
        ((t = t.dependencies), t !== null && Ku(t) && (Tt = !0));
    }
    function N0(t, e, n, l) {
      j = t;
      var a = 0;
      do {
        if ((oa && (ca = null), (vi = 0), (oa = !1), 25 <= a))
          throw Error(N(301));
        if (((a += 1), (St = it = null), t.updateQueue != null)) {
          var i = t.updateQueue;
          ((i.lastEffect = null),
            (i.events = null),
            (i.stores = null),
            i.memoCache != null && (i.memoCache.index = 0));
        }
        ((B.H = bv), (i = e(n, l)));
      } while (oa);
      return i;
    }
    function fv() {
      var t = B.H,
        e = t.useState()[0];
      return (
        (e = typeof e.then == "function" ? Di(e) : e),
        (t = t.useState()[0]),
        (it !== null ? it.memoizedState : null) !== t && (j.flags |= 1024),
        e
      );
    }
    function ms() {
      var t = Iu !== 0;
      return ((Iu = 0), t);
    }
    function ps(t, e, n) {
      ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~n));
    }
    function hs(t) {
      if (Wu) {
        for (t = t.memoizedState; t !== null; ) {
          var e = t.queue;
          (e !== null && (e.pending = null), (t = t.next));
        }
        Wu = !1;
      }
      ((hn = 0), (St = it = j = null), (oa = !1), (vi = Iu = 0), (ca = null));
    }
    function Jt() {
      var t = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        St === null ? (j.memoizedState = St = t) : (St = St.next = t),
        St
      );
    }
    function bt() {
      if (it === null) {
        var t = j.alternate;
        t = t !== null ? t.memoizedState : null;
      } else t = it.next;
      var e = St === null ? j.memoizedState : St.next;
      if (e !== null) ((St = e), (it = t));
      else {
        if (t === null)
          throw j.alternate === null ? Error(N(467)) : Error(N(310));
        ((it = t),
          (t = {
            memoizedState: it.memoizedState,
            baseState: it.baseState,
            baseQueue: it.baseQueue,
            queue: it.queue,
            next: null,
          }),
          St === null ? (j.memoizedState = St = t) : (St = St.next = t));
      }
      return St;
    }
    function To() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Di(t) {
      var e = vi;
      return (
        (vi += 1),
        ca === null && (ca = []),
        (t = y0(ca, t, e)),
        (e = j),
        (St === null ? e.memoizedState : St.next) === null &&
          ((e = e.alternate),
          (B.H = e === null || e.memoizedState === null ? ep : np)),
        t
      );
    }
    function Eo(t) {
      if (t !== null && typeof t == "object") {
        if (typeof t.then == "function") return Di(t);
        if (t.$$typeof === kh) return;
        if (t.$$typeof === Ze) return Ut(t);
      }
      throw Error(N(438, String(t)));
    }
    function gs(t) {
      var e = null,
        n = j.updateQueue;
      if ((n !== null && (e = n.memoCache), e == null)) {
        var l = j.alternate;
        l !== null &&
          ((l = l.updateQueue),
          l !== null &&
            ((l = l.memoCache),
            l != null &&
              (e = {
                data: l.data.map(function (a) {
                  return a.slice();
                }),
                index: 0,
              })));
      }
      if (
        (e == null && (e = { data: [], index: 0 }),
        n === null && ((n = To()), (j.updateQueue = n)),
        (n.memoCache = e),
        (n = e.data[e.index]),
        n === void 0)
      )
        for (n = e.data[e.index] = Array(t), l = 0; l < t; l++) n[l] = Zh;
      return (e.index++, n);
    }
    function gn(t, e) {
      return typeof e == "function" ? e(t) : e;
    }
    function Nu(t) {
      var e = bt();
      return vs(e, it, t);
    }
    function vs(t, e, n) {
      var l = t.queue;
      if (l === null) throw Error(N(311));
      l.lastRenderedReducer = n;
      var a = t.baseQueue,
        i = l.pending;
      if (i !== null) {
        if (a !== null) {
          var u = a.next;
          ((a.next = i.next), (i.next = u));
        }
        ((e.baseQueue = a = i), (l.pending = null));
      }
      if (((i = t.baseState), a === null)) t.memoizedState = i;
      else {
        e = a.next;
        var o = (u = null),
          f = null,
          h = e,
          r = !1;
        do {
          var s = h.lane & -536870913;
          if (s !== h.lane ? (K & s) === s : (hn & s) === s) {
            var m = h.revertLane;
            if (m === 0)
              (f !== null &&
                (f = f.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: h.action,
                    hasEagerState: h.hasEagerState,
                    eagerState: h.eagerState,
                    next: null,
                  }),
                s === Sl && (r = !0));
            else if ((hn & m) === m) {
              ((h = h.next), m === Sl && (r = !0));
              continue;
            } else
              ((s = {
                lane: 0,
                revertLane: h.revertLane,
                gesture: null,
                action: h.action,
                hasEagerState: h.hasEagerState,
                eagerState: h.eagerState,
                next: null,
              }),
                f === null ? ((o = f = s), (u = i)) : (f = f.next = s),
                (j.lanes |= m),
                (Pn |= m));
            ((s = h.action),
              Tl && n(i, s),
              (i = h.hasEagerState ? h.eagerState : n(i, s)));
          } else
            ((m = {
              lane: s,
              revertLane: h.revertLane,
              gesture: h.gesture,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null,
            }),
              f === null ? ((o = f = m), (u = i)) : (f = f.next = m),
              (j.lanes |= s),
              (Pn |= s));
          h = h.next;
        } while (h !== null && h !== e);
        if (
          (f === null ? (u = i) : (f.next = o),
          !ge(i, t.memoizedState) && ((Tt = !0), r && ((n = ia), n !== null)))
        )
          throw n;
        ((t.memoizedState = i),
          (t.baseState = u),
          (t.baseQueue = f),
          (l.lastRenderedState = i));
      }
      return (a === null && (l.lanes = 0), [t.memoizedState, l.dispatch]);
    }
    function bc(t) {
      var e = bt(),
        n = e.queue;
      if (n === null) throw Error(N(311));
      n.lastRenderedReducer = t;
      var l = n.dispatch,
        a = n.pending,
        i = e.memoizedState;
      if (a !== null) {
        n.pending = null;
        var u = (a = a.next);
        do ((i = t(i, u.action)), (u = u.next));
        while (u !== a);
        (ge(i, e.memoizedState) || (Tt = !0),
          (e.memoizedState = i),
          e.baseQueue === null && (e.baseState = i),
          (n.lastRenderedState = i));
      }
      return [i, l];
    }
    function w0(t, e, n) {
      var l = j,
        a = bt(),
        i = V;
      if (i) {
        if (n === void 0) throw Error(N(407));
        n = n();
      } else n = e();
      var u = !ge((it || a).memoizedState, n);
      if (
        (u && ((a.memoizedState = n), (Tt = !0)),
        (a = a.queue),
        bs(C0.bind(null, l, a, t), [t]),
        (t =
          a.getSnapshot !== e ||
          u ||
          (St !== null && (St.memoizedState.tag & 1) !== 0)),
        ha(t ? 9 : 8, { destroy: void 0 }, O0.bind(null, l, a, n, e), null),
        t)
      ) {
        if (((l.flags |= 2048), ut === null)) throw Error(N(349));
        i || (hn & 127) !== 0 || A0(l, e, n);
      }
      return n;
    }
    function A0(t, e, n) {
      ((t.flags |= 16384),
        (t = { getSnapshot: e, value: n }),
        (e = j.updateQueue),
        e === null
          ? ((e = To()), (j.updateQueue = e), (e.stores = [t]))
          : ((n = e.stores), n === null ? (e.stores = [t]) : n.push(t)));
    }
    function O0(t, e, n, l) {
      ((e.value = n), (e.getSnapshot = l), _0(e) && D0(t));
    }
    function C0(t, e, n) {
      return n(function () {
        _0(e) && D0(t);
      });
    }
    function _0(t) {
      var e = t.getSnapshot;
      t = t.value;
      try {
        var n = e();
        return !ge(t, n);
      } catch {
        return !0;
      }
    }
    function D0(t) {
      var e = Ol(t, 2);
      e !== null && ae(e, t, 2);
    }
    function ur(t) {
      var e = Jt();
      if (typeof t == "function") {
        var n = t;
        if (((t = n()), Tl)) {
          Rn(!0);
          try {
            n();
          } finally {
            Rn(!1);
          }
        }
      }
      return (
        (e.memoizedState = e.baseState = t),
        (e.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: gn,
          lastRenderedState: t,
        }),
        e
      );
    }
    function R0(t, e, n, l) {
      return ((t.baseState = n), vs(t, it, typeof l == "function" ? l : gn));
    }
    function dv(t, e, n, l, a) {
      if (No(t)) throw Error(N(485));
      if (((t = e.action), t !== null)) {
        var i = {
          payload: a,
          action: t,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (u) {
            i.listeners.push(u);
          },
        };
        (B.T !== null ? n(!0) : (i.isTransition = !1),
          l(i),
          (n = e.pending),
          n === null
            ? ((i.next = e.pending = i), U0(e, i))
            : ((i.next = n.next), (e.pending = n.next = i)));
      }
    }
    function U0(t, e) {
      var n = e.action,
        l = e.payload,
        a = t.state;
      if (e.isTransition) {
        var i = B.T,
          u = {};
        ((u.types = i !== null ? i.types : null), (B.T = u));
        try {
          var o = n(a, l),
            f = B.S;
          (f !== null && f(u, o), Sd(t, e, o));
        } catch (h) {
          or(t, e, h);
        } finally {
          (i !== null && u.types !== null && (i.types = u.types), (B.T = i));
        }
      } else
        try {
          ((i = n(a, l)), Sd(t, e, i));
        } catch (h) {
          or(t, e, h);
        }
    }
    function Sd(t, e, n) {
      n !== null && typeof n == "object" && typeof n.then == "function"
        ? n.then(
            function (l) {
              zd(t, e, l);
            },
            function (l) {
              return or(t, e, l);
            },
          )
        : zd(t, e, n);
    }
    function zd(t, e, n) {
      ((e.status = "fulfilled"),
        (e.value = n),
        H0(e),
        (t.state = n),
        (e = t.pending),
        e !== null &&
          ((n = e.next),
          n === e
            ? (t.pending = null)
            : ((n = n.next), (e.next = n), U0(t, n))));
    }
    function or(t, e, n) {
      var l = t.pending;
      if (((t.pending = null), l !== null)) {
        l = l.next;
        do ((e.status = "rejected"), (e.reason = n), H0(e), (e = e.next));
        while (e !== l);
      }
      t.action = null;
    }
    function H0(t) {
      t = t.listeners;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
    function q0(t, e) {
      return e;
    }
    function Td(t, e) {
      if (V) {
        var n = ut.formState;
        if (n !== null) {
          t: {
            var l = j;
            if (V) {
              if (st) {
                e: {
                  for (var a = st, i = Me; a.nodeType !== 8; ) {
                    if (!i) {
                      a = null;
                      break e;
                    }
                    if (((a = Ne(a.nextSibling)), a === null)) {
                      a = null;
                      break e;
                    }
                  }
                  ((i = a.data), (a = i === "F!" || i === "F" ? a : null));
                }
                if (a) {
                  ((st = Ne(a.nextSibling)), (l = a.data === "F!"));
                  break t;
                }
              }
              Fn(l);
            }
            l = !1;
          }
          l && (e = n[0]);
        }
      }
      return (
        (n = Jt()),
        (n.memoizedState = n.baseState = e),
        (l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: q0,
          lastRenderedState: e,
        }),
        (n.queue = l),
        (n = I0.bind(null, j, l)),
        (l.dispatch = n),
        (l = ur(!1)),
        (i = zs.bind(null, j, !1, l.queue)),
        (l = Jt()),
        (a = { state: e, dispatch: null, action: t, pending: null }),
        (l.queue = a),
        (n = dv.bind(null, j, a, i, n)),
        (a.dispatch = n),
        (l.memoizedState = t),
        [e, n, !1]
      );
    }
    function Ed(t) {
      var e = bt();
      return B0(e, it, t);
    }
    function B0(t, e, n) {
      if (
        ((e = vs(t, e, q0)[0]),
        (t = Nu(gn)[0]),
        typeof e == "object" && e !== null && typeof e.then == "function")
      )
        try {
          var l = Di(e);
        } catch (u) {
          throw u === wa ? zo : u;
        }
      else l = e;
      e = bt();
      var a = e.queue,
        i = a.dispatch;
      return (
        n !== e.memoizedState &&
          ((j.flags |= 2048),
          ha(9, { destroy: void 0 }, mv.bind(null, a, n), null)),
        [l, i, t]
      );
    }
    function mv(t, e) {
      t.action = e;
    }
    function Md(t) {
      var e = bt(),
        n = it;
      if (n !== null) return B0(e, n, t);
      (bt(), (e = e.memoizedState), (n = bt()));
      var l = n.queue.dispatch;
      return ((n.memoizedState = t), [e, l, !1]);
    }
    function ha(t, e, n, l) {
      return (
        (t = { tag: t, create: n, deps: l, inst: e, next: null }),
        (e = j.updateQueue),
        e === null && ((e = To()), (j.updateQueue = e)),
        (n = e.lastEffect),
        n === null
          ? (e.lastEffect = t.next = t)
          : ((l = n.next), (n.next = t), (t.next = l), (e.lastEffect = t)),
        t
      );
    }
    function Y0() {
      return bt().memoizedState;
    }
    function wu(t, e, n, l) {
      var a = Jt();
      ((j.flags |= t),
        (a.memoizedState = ha(
          1 | e,
          { destroy: void 0 },
          n,
          l === void 0 ? null : l,
        )));
    }
    function Mo(t, e, n, l) {
      var a = bt();
      l = l === void 0 ? null : l;
      var i = a.memoizedState.inst;
      it !== null && l !== null && fs(l, it.memoizedState.deps)
        ? (a.memoizedState = ha(e, i, n, l))
        : ((j.flags |= t), (a.memoizedState = ha(1 | e, i, n, l)));
    }
    function Nd(t, e) {
      wu(8390656, 8, t, e);
    }
    function bs(t, e) {
      Mo(2048, 8, t, e);
    }
    function pv(t) {
      j.flags |= 4;
      var e = j.updateQueue;
      if (e === null) ((e = To()), (j.updateQueue = e), (e.events = [t]));
      else {
        var n = e.events;
        n === null ? (e.events = [t]) : n.push(t);
      }
    }
    function j0(t) {
      var e = bt().memoizedState;
      return (
        pv({ ref: e, nextImpl: t }),
        function () {
          if (($ & 2) !== 0) throw Error(N(440));
          return e.impl.apply(void 0, arguments);
        }
      );
    }
    function G0(t, e) {
      return Mo(4, 2, t, e);
    }
    function L0(t, e) {
      return Mo(4, 4, t, e);
    }
    function V0(t, e) {
      if (typeof e == "function") {
        t = t();
        var n = e(t);
        return function () {
          typeof n == "function" ? n() : e(null);
        };
      }
      if (e != null)
        return (
          (t = t()),
          (e.current = t),
          function () {
            e.current = null;
          }
        );
    }
    function X0(t, e, n) {
      ((n = n != null ? n.concat([t]) : null),
        Mo(4, 4, V0.bind(null, e, t), n));
    }
    function ys() {}
    function Q0(t, e) {
      var n = bt();
      e = e === void 0 ? null : e;
      var l = n.memoizedState;
      return e !== null && fs(e, l[1]) ? l[0] : ((n.memoizedState = [t, e]), t);
    }
    function Z0(t, e) {
      var n = bt();
      e = e === void 0 ? null : e;
      var l = n.memoizedState;
      if (e !== null && fs(e, l[1])) return l[0];
      if (((l = t()), Tl)) {
        Rn(!0);
        try {
          t();
        } finally {
          Rn(!1);
        }
      }
      return ((n.memoizedState = [l, e]), l);
    }
    function xs(t, e, n) {
      return n === void 0 || ((hn & 1073741824) !== 0 && (K & 261930) === 0)
        ? (t.memoizedState = e)
        : ((t.memoizedState = n), (t = Bp()), (j.lanes |= t), (Pn |= t), n);
    }
    function k0(t, e, n, l) {
      return ge(n, e)
        ? n
        : Wn.current !== null
          ? ((t = xs(t, n, l)), ge(t, e) || (Tt = !0), t)
          : (hn & 106) === 0 || ((hn & 1073741824) !== 0 && (K & 261930) === 0)
            ? ((Tt = !0), (t.memoizedState = n))
            : ((t = Bp()), (j.lanes |= t), (Pn |= t), e);
    }
    function K0(t, e, n, l, a) {
      var i = F.p;
      F.p = i !== 0 && 8 > i ? i : 8;
      var u = B.T,
        o = {};
      ((o.types = u !== null ? u.types : null), (B.T = o), zs(t, !1, e, n));
      try {
        var f = a(),
          h = B.S;
        if (
          (h !== null && h(o, f),
          f !== null && typeof f == "object" && typeof f.then == "function")
        ) {
          var r = rv(f, l);
          li(t, e, r, he(t));
        } else li(t, e, l, he(t));
      } catch (s) {
        li(t, e, { then: function () {}, status: "rejected", reason: s }, he());
      } finally {
        ((F.p = i),
          u !== null && o.types !== null && (u.types = o.types),
          (B.T = u));
      }
    }
    function hv() {}
    function cr(t, e, n, l) {
      if (t.tag !== 5) throw Error(N(476));
      var a = J0(t).queue;
      K0(
        t,
        a,
        e,
        ml,
        n === null
          ? hv
          : function () {
              return ($0(t), n(l));
            },
      );
    }
    function J0(t) {
      var e = t.memoizedState;
      if (e !== null) return e;
      e = {
        memoizedState: ml,
        baseState: ml,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: gn,
          lastRenderedState: ml,
        },
        next: null,
      };
      var n = {};
      return (
        (e.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: gn,
            lastRenderedState: n,
          },
          next: null,
        }),
        (t.memoizedState = e),
        (t = t.alternate),
        t !== null && (t.memoizedState = e),
        e
      );
    }
    function $0(t) {
      var e = J0(t);
      (e.next === null && (e = t.alternate.memoizedState),
        li(t, e.next.queue, {}, he()));
    }
    function Ss() {
      return Ut(za);
    }
    function F0() {
      return bt().memoizedState;
    }
    function W0() {
      return bt().memoizedState;
    }
    function gv(t) {
      for (var e = t.return; e !== null; ) {
        switch (e.tag) {
          case 24:
          case 3:
            var n = he();
            t = Ln(n);
            var l = Vn(e, t, n);
            (l !== null && (ae(l, e, n), ti(l, e, n)),
              (e = { cache: is() }),
              (t.payload = e));
            return;
        }
        e = e.return;
      }
    }
    function vv(t, e, n) {
      var l = he();
      ((n = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        No(t)
          ? P0(e, n)
          : ((n = ns(t, e, n, l)), n !== null && (ae(n, t, l), tp(n, e, l))));
    }
    function I0(t, e, n) {
      var l = he();
      li(t, e, n, l);
    }
    function li(t, e, n, l) {
      var a = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (No(t)) P0(e, a);
      else {
        var i = t.alternate;
        if (
          t.lanes === 0 &&
          (i === null || i.lanes === 0) &&
          ((i = e.lastRenderedReducer), i !== null)
        )
          try {
            var u = e.lastRenderedState,
              o = i(u, n);
            if (((a.hasEagerState = !0), (a.eagerState = o), ge(o, u)))
              return (xo(t, e, a, 0), ut === null && yo(), !1);
          } catch {}
        if (((n = ns(t, e, a, l)), n !== null))
          return (ae(n, t, l), tp(n, e, l), !0);
      }
      return !1;
    }
    function zs(t, e, n, l) {
      if (
        ((l = {
          lane: 2,
          revertLane: Rs(),
          gesture: null,
          action: l,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        No(t))
      ) {
        if (e) throw Error(N(479));
      } else ((e = ns(t, n, l, 2)), e !== null && ae(e, t, 2));
    }
    function No(t) {
      var e = t.alternate;
      return t === j || (e !== null && e === j);
    }
    function P0(t, e) {
      oa = Wu = !0;
      var n = t.pending;
      (n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
        (t.pending = e));
    }
    function tp(t, e, n) {
      if ((n & 4194048) !== 0) {
        var l = e.lanes;
        ((l &= t.pendingLanes), (n |= l), (e.lanes = n), Ym(t, n));
      }
    }
    var Pu = {
        readContext: Ut,
        use: Eo,
        useCallback: gt,
        useContext: gt,
        useEffect: gt,
        useImperativeHandle: gt,
        useLayoutEffect: gt,
        useInsertionEffect: gt,
        useMemo: gt,
        useReducer: gt,
        useRef: gt,
        useState: gt,
        useDebugValue: gt,
        useDeferredValue: gt,
        useTransition: gt,
        useSyncExternalStore: gt,
        useId: gt,
        useHostTransitionStatus: gt,
        useFormState: gt,
        useActionState: gt,
        useOptimistic: gt,
        useMemoCache: gt,
        useCacheRefresh: gt,
        useEffectEvent: gt,
      },
      ep = {
        readContext: Ut,
        use: Eo,
        useCallback: function (t, e) {
          return ((Jt().memoizedState = [t, e === void 0 ? null : e]), t);
        },
        useContext: Ut,
        useEffect: Nd,
        useImperativeHandle: function (t, e, n) {
          ((n = n != null ? n.concat([t]) : null),
            wu(4194308, 4, V0.bind(null, e, t), n));
        },
        useLayoutEffect: function (t, e) {
          return wu(4194308, 4, t, e);
        },
        useInsertionEffect: function (t, e) {
          wu(4, 2, t, e);
        },
        useMemo: function (t, e) {
          var n = Jt();
          e = e === void 0 ? null : e;
          var l = t();
          if (Tl) {
            Rn(!0);
            try {
              t();
            } finally {
              Rn(!1);
            }
          }
          return ((n.memoizedState = [l, e]), l);
        },
        useReducer: function (t, e, n) {
          var l = Jt();
          if (n !== void 0) {
            var a = n(e);
            if (Tl) {
              Rn(!0);
              try {
                n(e);
              } finally {
                Rn(!1);
              }
            }
          } else a = e;
          return (
            (l.memoizedState = l.baseState = a),
            (t = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: t,
              lastRenderedState: a,
            }),
            (l.queue = t),
            (t = t.dispatch = vv.bind(null, j, t)),
            [l.memoizedState, t]
          );
        },
        useRef: function (t) {
          var e = Jt();
          return ((t = { current: t }), (e.memoizedState = t));
        },
        useState: function (t) {
          t = ur(t);
          var e = t.queue,
            n = I0.bind(null, j, e);
          return ((e.dispatch = n), [t.memoizedState, n]);
        },
        useDebugValue: ys,
        useDeferredValue: function (t, e) {
          var n = Jt();
          return xs(n, t, e);
        },
        useTransition: function () {
          var t = ur(!1);
          return (
            (t = K0.bind(null, j, t.queue, !0, !1)),
            (Jt().memoizedState = t),
            [!1, t]
          );
        },
        useSyncExternalStore: function (t, e, n) {
          var l = j,
            a = Jt();
          if (V) {
            if (n === void 0) throw Error(N(407));
            n = n();
          } else {
            if (((n = e()), ut === null)) throw Error(N(349));
            (K & 127) !== 0 || A0(l, e, n);
          }
          a.memoizedState = n;
          var i = { value: n, getSnapshot: e };
          return (
            (a.queue = i),
            Nd(C0.bind(null, l, i, t), [t]),
            (l.flags |= 2048),
            ha(9, { destroy: void 0 }, O0.bind(null, l, i, n, e), null),
            n
          );
        },
        useId: function () {
          var t = Jt(),
            e = ut.identifierPrefix;
          if (V) {
            var n = Je,
              l = Ke;
            ((n = (l & ~(1 << (32 - pe(l) - 1))).toString(32) + n),
              (e = "_" + e + "R_" + n),
              (n = Iu++),
              0 < n && (e += "H" + n.toString(32)),
              (e += "_"));
          } else ((n = sv++), (e = "_" + e + "r_" + n.toString(32) + "_"));
          return (t.memoizedState = e);
        },
        useHostTransitionStatus: Ss,
        useFormState: Td,
        useActionState: Td,
        useOptimistic: function (t) {
          var e = Jt();
          e.memoizedState = e.baseState = t;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (e.queue = n),
            (e = zs.bind(null, j, !0, n)),
            (n.dispatch = e),
            [t, e]
          );
        },
        useMemoCache: gs,
        useCacheRefresh: function () {
          return (Jt().memoizedState = gv.bind(null, j));
        },
        useEffectEvent: function (t) {
          var e = Jt(),
            n = { impl: t };
          return (
            (e.memoizedState = n),
            function () {
              if (($ & 2) !== 0) throw Error(N(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      np = {
        readContext: Ut,
        use: Eo,
        useCallback: Q0,
        useContext: Ut,
        useEffect: bs,
        useImperativeHandle: X0,
        useInsertionEffect: G0,
        useLayoutEffect: L0,
        useMemo: Z0,
        useReducer: Nu,
        useRef: Y0,
        useState: function () {
          return Nu(gn);
        },
        useDebugValue: ys,
        useDeferredValue: function (t, e) {
          var n = bt();
          return k0(n, it.memoizedState, t, e);
        },
        useTransition: function () {
          var t = Nu(gn)[0],
            e = bt().memoizedState;
          return [typeof t == "boolean" ? t : Di(t), e];
        },
        useSyncExternalStore: w0,
        useId: F0,
        useHostTransitionStatus: Ss,
        useFormState: Ed,
        useActionState: Ed,
        useOptimistic: function (t, e) {
          var n = bt();
          return R0(n, it, t, e);
        },
        useMemoCache: gs,
        useCacheRefresh: W0,
        useEffectEvent: j0,
      },
      bv = {
        readContext: Ut,
        use: Eo,
        useCallback: Q0,
        useContext: Ut,
        useEffect: bs,
        useImperativeHandle: X0,
        useInsertionEffect: G0,
        useLayoutEffect: L0,
        useMemo: Z0,
        useReducer: bc,
        useRef: Y0,
        useState: function () {
          return bc(gn);
        },
        useDebugValue: ys,
        useDeferredValue: function (t, e) {
          var n = bt();
          return it === null ? xs(n, t, e) : k0(n, it.memoizedState, t, e);
        },
        useTransition: function () {
          var t = bc(gn)[0],
            e = bt().memoizedState;
          return [typeof t == "boolean" ? t : Di(t), e];
        },
        useSyncExternalStore: w0,
        useId: F0,
        useHostTransitionStatus: Ss,
        useFormState: Md,
        useActionState: Md,
        useOptimistic: function (t, e) {
          var n = bt();
          return it !== null
            ? R0(n, it, t, e)
            : ((n.baseState = t), [t, n.queue.dispatch]);
        },
        useMemoCache: gs,
        useCacheRefresh: W0,
        useEffectEvent: j0,
      };
    function yc(t, e, n, l) {
      ((e = t.memoizedState),
        (n = n(l, e)),
        (n = n == null ? e : ot({}, e, n)),
        (t.memoizedState = n),
        t.lanes === 0 && (t.updateQueue.baseState = n));
    }
    var rr = {
      enqueueSetState: function (t, e, n) {
        t = t._reactInternals;
        var l = he(),
          a = Ln(l);
        ((a.payload = e),
          n != null && (a.callback = n),
          (e = Vn(t, a, l)),
          e !== null && (ae(e, t, l), ti(e, t, l)));
      },
      enqueueReplaceState: function (t, e, n) {
        t = t._reactInternals;
        var l = he(),
          a = Ln(l);
        ((a.tag = 1),
          (a.payload = e),
          n != null && (a.callback = n),
          (e = Vn(t, a, l)),
          e !== null && (ae(e, t, l), ti(e, t, l)));
      },
      enqueueForceUpdate: function (t, e) {
        t = t._reactInternals;
        var n = he(),
          l = Ln(n);
        ((l.tag = 2),
          e != null && (l.callback = e),
          (e = Vn(t, l, n)),
          e !== null && (ae(e, t, n), ti(e, t, n)));
      },
    };
    function wd(t, e, n, l, a, i, u) {
      return (
        (t = t.stateNode),
        typeof t.shouldComponentUpdate == "function"
          ? t.shouldComponentUpdate(l, i, u)
          : e.prototype && e.prototype.isPureReactComponent
            ? !di(n, l) || !di(a, i)
            : !0
      );
    }
    function Ad(t, e, n, l) {
      ((t = e.state),
        typeof e.componentWillReceiveProps == "function" &&
          e.componentWillReceiveProps(n, l),
        typeof e.UNSAFE_componentWillReceiveProps == "function" &&
          e.UNSAFE_componentWillReceiveProps(n, l),
        e.state !== t && rr.enqueueReplaceState(e, e.state, null));
    }
    function El(t, e) {
      var n = e;
      if ("ref" in e) {
        n = {};
        for (var l in e) l !== "ref" && (n[l] = e[l]);
      }
      if ((t = t.defaultProps)) {
        n === e && (n = ot({}, n));
        for (var a in t) n[a] === void 0 && (n[a] = t[a]);
      }
      return n;
    }
    function lp(t) {
      Xu(t);
    }
    function ap(t) {
      console.error(t);
    }
    function ip(t) {
      Xu(t);
    }
    function to(t, e) {
      try {
        var n = t.onUncaughtError;
        n(e.value, { componentStack: e.stack });
      } catch (l) {
        setTimeout(function () {
          throw l;
        });
      }
    }
    function Od(t, e, n) {
      try {
        var l = t.onCaughtError;
        l(n.value, {
          componentStack: n.stack,
          errorBoundary: e.tag === 1 ? e.stateNode : null,
        });
      } catch (a) {
        setTimeout(function () {
          throw a;
        });
      }
    }
    function sr(t, e, n) {
      return (
        (n = Ln(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          to(t, e);
        }),
        n
      );
    }
    function up(t) {
      return ((t = Ln(t)), (t.tag = 3), t);
    }
    function op(t, e, n, l) {
      var a = n.type.getDerivedStateFromError;
      if (typeof a == "function") {
        var i = l.value;
        ((t.payload = function () {
          return a(i);
        }),
          (t.callback = function () {
            Od(e, n, l);
          }));
      }
      var u = n.stateNode;
      u !== null &&
        typeof u.componentDidCatch == "function" &&
        (t.callback = function () {
          (Od(e, n, l),
            typeof a != "function" &&
              (Zn === null ? (Zn = new Set([this])) : Zn.add(this)));
          var o = l.stack;
          this.componentDidCatch(l.value, {
            componentStack: o !== null ? o : "",
          });
        });
    }
    function yv(t, e, n, l, a) {
      if (
        ((n.flags |= 32768),
        l !== null && typeof l == "object" && typeof l.then == "function")
      ) {
        if (
          ((e = n.alternate),
          e !== null && yl(e, n, a, !0),
          (n = Yt.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
            case 19:
              return (
                Vt === null
                  ? co()
                  : n.alternate === null && vt === 0 && (vt = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = a),
                l === Ju
                  ? (n.flags |= 16384)
                  : ((e = n.updateQueue),
                    e === null ? (n.updateQueue = new Set([l])) : e.add(l),
                    Nc(t, l, a)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                l === Ju
                  ? (n.flags |= 16384)
                  : ((e = n.updateQueue),
                    e === null
                      ? ((e = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([l]),
                        }),
                        (n.updateQueue = e))
                      : ((n = e.retryQueue),
                        n === null ? (e.retryQueue = new Set([l])) : n.add(l)),
                    Nc(t, l, a)),
                !1
              );
          }
          throw Error(N(435, n.tag));
        }
        return (Nc(t, l, a), co(), !1);
      }
      if (V)
        return (
          (e = Yt.current),
          e !== null
            ? ((e.flags & 65536) === 0 && (e.flags |= 256),
              (e.flags |= 65536),
              (e.lanes = a),
              l !== Ic && ((t = Error(N(422), { cause: l })), pi(Ee(t, n))))
            : (l !== Ic && ((e = Error(N(423), { cause: l })), pi(Ee(e, n))),
              (t = t.current.alternate),
              (t.flags |= 65536),
              (a &= -a),
              (t.lanes |= a),
              (l = Ee(l, n)),
              (a = sr(t.stateNode, l, a)),
              vc(t, a),
              vt !== 4 && (vt = 2)),
          !1
        );
      var i = Error(N(520), { cause: l });
      if (
        ((i = Ee(i, n)),
        oi === null ? (oi = [i]) : oi.push(i),
        vt !== 4 && (vt = 2),
        e === null)
      )
        return !0;
      ((l = Ee(l, n)), (n = e));
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (t = a & -a),
              (n.lanes |= t),
              (t = sr(n.stateNode, l, t)),
              vc(n, t),
              !1
            );
          case 1:
            if (
              ((e = n.type),
              (i = n.stateNode),
              (n.flags & 128) === 0 &&
                (typeof e.getDerivedStateFromError == "function" ||
                  (i !== null &&
                    typeof i.componentDidCatch == "function" &&
                    (Zn === null || !Zn.has(i)))))
            )
              return (
                (n.flags |= 65536),
                (a &= -a),
                (n.lanes |= a),
                (a = up(a)),
                op(a, t, n, l),
                vc(n, a),
                !1
              );
            break;
          case 22:
            if (n.memoizedState !== null) return ((n.flags |= 65536), !1);
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var Ts = Error(N(461)),
      Tt = !1;
    function Mt(t, e, n, l) {
      e.child = t === null ? S0(e, null, n, l) : zl(e, t.child, n, l);
    }
    function Cd(t, e, n, l, a) {
      n = n.render;
      var i = e.ref;
      if ("ref" in l) {
        var u = {};
        for (var o in l) o !== "ref" && (u[o] = l[o]);
      } else u = l;
      return (
        xl(e),
        (l = ds(t, e, n, u, i, a)),
        (o = ms()),
        t !== null && !Tt
          ? (ps(t, e, a), vn(t, e, a))
          : (V && o && So(e), (e.flags |= 1), Mt(t, e, l, a), e.child)
      );
    }
    function _d(t, e, n, l, a) {
      if (t === null) {
        var i = n.type;
        return typeof i == "function" &&
          !ls(i) &&
          i.defaultProps === void 0 &&
          n.compare === null
          ? ((e.tag = 15), (e.type = i), cp(t, e, i, l, a))
          : ((t = Tu(n.type, null, l, e, e.mode, a)),
            (t.ref = e.ref),
            (t.return = e),
            (e.child = t));
      }
      if (((i = t.child), !Ms(t, a))) {
        var u = i.memoizedProps;
        if (
          ((n = n.compare),
          (n = n !== null ? n : di),
          n(u, l) && t.ref === e.ref)
        )
          return vn(t, e, a);
      }
      return (
        (e.flags |= 1),
        (t = fn(i, l)),
        (t.ref = e.ref),
        (t.return = e),
        (e.child = t)
      );
    }
    function cp(t, e, n, l, a) {
      if (t !== null) {
        var i = t.memoizedProps;
        if (di(i, l) && t.ref === e.ref)
          if (((Tt = !1), (e.pendingProps = l = i), Ms(t, a)))
            (t.flags & 131072) !== 0 && (Tt = !0);
          else return ((e.lanes = t.lanes), vn(t, e, a));
      }
      return fr(t, e, n, l, a);
    }
    function rp(t, e, n, l) {
      var a = l.children,
        i = t !== null ? t.memoizedState : null;
      if (
        (t === null &&
          e.stateNode === null &&
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        l.mode === "hidden")
      ) {
        if ((e.flags & 128) !== 0) {
          if (((i = i !== null ? i.baseLanes | n : n), t !== null)) {
            for (l = e.child = t.child, a = 0; l !== null; )
              ((a = a | l.lanes | l.childLanes), (l = l.sibling));
            l = a & ~i;
          } else ((l = 0), (e.child = null));
          return Dd(t, e, i, n, l);
        }
        if ((n & 536870912) !== 0)
          ((e.memoizedState = { baseLanes: 0, cachePool: null }),
            t !== null && Mu(e, i !== null ? i.cachePool : null),
            i !== null ? xd(e, i) : ar(),
            E0(e));
        else
          return (
            (l = e.lanes = 536870912),
            Dd(t, e, i !== null ? i.baseLanes | n : n, n, l)
          );
      } else
        i !== null
          ? (Mu(e, i.cachePool), xd(e, i), Qn(), (e.memoizedState = null))
          : (t !== null && Mu(e, null), ar(), Qn());
      return (Mt(t, e, a, n), e.child);
    }
    function ai(t, e) {
      return (
        (t !== null && t.tag === 22) ||
          e.stateNode !== null ||
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        e.sibling
      );
    }
    function Dd(t, e, n, l, a) {
      var i = us();
      return (
        (i = i === null ? null : { parent: zt._currentValue, pool: i }),
        (e.memoizedState = { baseLanes: n, cachePool: i }),
        t !== null && Mu(e, null),
        ar(),
        E0(e),
        t !== null && yl(t, e, l, !0),
        (e.childLanes = a),
        null
      );
    }
    function Au(t, e) {
      return (
        (e = wo({ mode: e.mode, children: e.children }, t.mode)),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function Rd(t, e, n) {
      return (
        zl(e, t.child, null, n),
        (t = Au(e, e.pendingProps)),
        (t.flags |= 2),
        re(e),
        (e.memoizedState = null),
        t
      );
    }
    function xv(t, e, n) {
      var l = e.pendingProps,
        a = (e.flags & 128) !== 0;
      if (((e.flags &= -129), t === null)) {
        if (V) {
          if (l.mode === "hidden")
            return (
              (t = Au(e, l)),
              (e.lanes = 536870912),
              (t.memoizedState = { baseLanes: 0, cachePool: null }),
              ai(null, t)
            );
          if (
            (ir(e),
            (t = st)
              ? ((t = r1(t, Me)),
                (t = t !== null && t.data === "&" ? t : null),
                t !== null &&
                  ((e.memoizedState = {
                    dehydrated: t,
                    treeContext: $n !== null ? { id: Ke, overflow: Je } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = p0(t)),
                  (n.return = e),
                  (e.child = n),
                  (_t = e),
                  (st = null)))
              : (t = null),
            t === null)
          )
            throw Fn(e);
          return ((e.lanes = 536870912), null);
        }
        return Au(e, l);
      }
      var i = t.memoizedState;
      if (i !== null) {
        var u = i.dehydrated;
        if ((ir(e), a))
          if (e.flags & 256) ((e.flags &= -257), (e = Rd(t, e, n)));
          else if (e.memoizedState !== null)
            ((e.child = t.child), (e.flags |= 128), (e = null));
          else throw Error(N(558));
        else if (
          (Tt || yl(t, e, n, !1), (a = (n & t.childLanes) !== 0), Tt || a)
        ) {
          if (Wn.current === null) {
            if (
              ((l = ut),
              l !== null && ((u = jm(l, n)), u !== 0 && u !== i.retryLane))
            )
              throw ((i.retryLane = u), Ol(t, u), ae(l, t, u), Ts);
            co();
          }
          e = Rd(t, e, n);
        } else
          ((t = i.treeContext),
            (st = Ne(u.nextSibling)),
            (_t = e),
            (V = !0),
            (Gn = null),
            (Me = !1),
            t !== null && g0(e, t),
            (e = Au(e, l)),
            (e.flags |= 134221824));
        return e;
      }
      return (
        (t = fn(t.child, { mode: l.mode, children: l.children })),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function Ll(t, e) {
      var n = e.ref;
      if (n === null) t !== null && t.ref !== null && (e.flags |= 4194816);
      else {
        if (typeof n != "function" && typeof n != "object") throw Error(N(284));
        (t === null || t.ref !== n) && (e.flags |= 4194816);
      }
    }
    function fr(t, e, n, l, a) {
      return (
        xl(e),
        (n = ds(t, e, n, l, void 0, a)),
        (l = ms()),
        t !== null && !Tt
          ? (ps(t, e, a), vn(t, e, a))
          : (V && l && So(e), (e.flags |= 1), Mt(t, e, n, a), e.child)
      );
    }
    function Ud(t, e, n, l, a, i) {
      return (
        xl(e),
        (e.updateQueue = null),
        (n = N0(e, l, n, a)),
        M0(t),
        (l = ms()),
        t !== null && !Tt
          ? (ps(t, e, i), vn(t, e, i))
          : (V && l && So(e), (e.flags |= 1), Mt(t, e, n, i), e.child)
      );
    }
    function Hd(t, e, n, l, a) {
      if ((xl(e), e.stateNode === null)) {
        var i = Il,
          u = n.contextType;
        (typeof u == "object" && u !== null && (i = Ut(u)),
          (i = new n(l, i)),
          (e.memoizedState =
            i.state !== null && i.state !== void 0 ? i.state : null),
          (i.updater = rr),
          (e.stateNode = i),
          (i._reactInternals = e),
          (i = e.stateNode),
          (i.props = l),
          (i.state = e.memoizedState),
          (i.refs = {}),
          cs(e),
          (u = n.contextType),
          (i.context = typeof u == "object" && u !== null ? Ut(u) : Il),
          (i.state = e.memoizedState),
          (u = n.getDerivedStateFromProps),
          typeof u == "function" &&
            (yc(e, n, u, l), (i.state = e.memoizedState)),
          typeof n.getDerivedStateFromProps == "function" ||
            typeof i.getSnapshotBeforeUpdate == "function" ||
            (typeof i.UNSAFE_componentWillMount != "function" &&
              typeof i.componentWillMount != "function") ||
            ((u = i.state),
            typeof i.componentWillMount == "function" && i.componentWillMount(),
            typeof i.UNSAFE_componentWillMount == "function" &&
              i.UNSAFE_componentWillMount(),
            u !== i.state && rr.enqueueReplaceState(i, i.state, null),
            ni(e, l, i, a),
            ei(),
            (i.state = e.memoizedState)),
          typeof i.componentDidMount == "function" && (e.flags |= 4194308),
          (l = !0));
      } else if (t === null) {
        i = e.stateNode;
        var o = e.memoizedProps,
          f = El(n, o);
        i.props = f;
        var h = i.context,
          r = n.contextType;
        ((u = Il), typeof r == "object" && r !== null && (u = Ut(r)));
        var s = n.getDerivedStateFromProps;
        ((r =
          typeof s == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function"),
          (o = e.pendingProps !== o),
          r ||
            (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
              typeof i.componentWillReceiveProps != "function") ||
            ((o || h !== u) && Ad(e, i, l, u)),
          (_n = !1));
        var m = e.memoizedState;
        ((i.state = m),
          ni(e, l, i, a),
          ei(),
          (h = e.memoizedState),
          o || m !== h || _n
            ? (typeof s == "function" &&
                (yc(e, n, s, l), (h = e.memoizedState)),
              (f = _n || wd(e, n, f, l, m, h, u))
                ? (r ||
                    (typeof i.UNSAFE_componentWillMount != "function" &&
                      typeof i.componentWillMount != "function") ||
                    (typeof i.componentWillMount == "function" &&
                      i.componentWillMount(),
                    typeof i.UNSAFE_componentWillMount == "function" &&
                      i.UNSAFE_componentWillMount()),
                  typeof i.componentDidMount == "function" &&
                    (e.flags |= 4194308))
                : (typeof i.componentDidMount == "function" &&
                    (e.flags |= 4194308),
                  (e.memoizedProps = l),
                  (e.memoizedState = h)),
              (i.props = l),
              (i.state = h),
              (i.context = u),
              (l = f))
            : (typeof i.componentDidMount == "function" && (e.flags |= 4194308),
              (l = !1)));
      } else {
        ((i = e.stateNode),
          nr(t, e),
          (u = e.memoizedProps),
          (r = El(n, u)),
          (i.props = r),
          (s = e.pendingProps),
          (m = i.context),
          (h = n.contextType),
          (f = Il),
          typeof h == "object" && h !== null && (f = Ut(h)),
          (o = n.getDerivedStateFromProps),
          (h =
            typeof o == "function" ||
            typeof i.getSnapshotBeforeUpdate == "function") ||
            (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
              typeof i.componentWillReceiveProps != "function") ||
            ((u !== s || m !== f) && Ad(e, i, l, f)),
          (_n = !1),
          (m = e.memoizedState),
          (i.state = m),
          ni(e, l, i, a),
          ei());
        var g = e.memoizedState;
        u !== s ||
        m !== g ||
        _n ||
        (t !== null && t.dependencies !== null && Ku(t.dependencies))
          ? (typeof o == "function" && (yc(e, n, o, l), (g = e.memoizedState)),
            (r =
              _n ||
              wd(e, n, r, l, m, g, f) ||
              (t !== null && t.dependencies !== null && Ku(t.dependencies)))
              ? (h ||
                  (typeof i.UNSAFE_componentWillUpdate != "function" &&
                    typeof i.componentWillUpdate != "function") ||
                  (typeof i.componentWillUpdate == "function" &&
                    i.componentWillUpdate(l, g, f),
                  typeof i.UNSAFE_componentWillUpdate == "function" &&
                    i.UNSAFE_componentWillUpdate(l, g, f)),
                typeof i.componentDidUpdate == "function" && (e.flags |= 4),
                typeof i.getSnapshotBeforeUpdate == "function" &&
                  (e.flags |= 1024))
              : (typeof i.componentDidUpdate != "function" ||
                  (u === t.memoizedProps && m === t.memoizedState) ||
                  (e.flags |= 4),
                typeof i.getSnapshotBeforeUpdate != "function" ||
                  (u === t.memoizedProps && m === t.memoizedState) ||
                  (e.flags |= 1024),
                (e.memoizedProps = l),
                (e.memoizedState = g)),
            (i.props = l),
            (i.state = g),
            (i.context = f),
            (l = r))
          : (typeof i.componentDidUpdate != "function" ||
              (u === t.memoizedProps && m === t.memoizedState) ||
              (e.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (u === t.memoizedProps && m === t.memoizedState) ||
              (e.flags |= 1024),
            (l = !1));
      }
      return (
        (i = l),
        Ll(t, e),
        (l = (e.flags & 128) !== 0),
        i || l
          ? ((i = e.stateNode),
            (n =
              l && typeof n.getDerivedStateFromError != "function"
                ? null
                : i.render()),
            (e.flags |= 1),
            t !== null && l
              ? ((e.child = zl(e, t.child, null, a)),
                (e.child = zl(e, null, n, a)))
              : Mt(t, e, n, a),
            (e.memoizedState = i.state),
            (t = e.child))
          : (t = vn(t, e, a)),
        t
      );
    }
    function qd(t, e, n, l) {
      return (bl(), (e.flags |= 256), Mt(t, e, n, l), e.child);
    }
    var dr = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function mr(t) {
      return { baseLanes: t, cachePool: b0() };
    }
    function pr(t, e, n) {
      return ((t = t !== null ? t.childLanes & ~n : 0), e && (t |= fe), t);
    }
    function sp(t, e, n) {
      var l = e.pendingProps,
        a = !1,
        i = (e.flags & 128) !== 0,
        u;
      if (
        ((u = i) ||
          (u =
            t !== null && t.memoizedState === null
              ? !1
              : (qt.current & 2) !== 0),
        u && ((a = !0), (e.flags &= -129)),
        (u = (e.flags & 32) !== 0),
        (e.flags &= -33),
        t === null)
      ) {
        if (V) {
          if (
            (a ? Xn(e) : Qn(),
            (t = st)
              ? ((t = r1(t, Me)),
                (t = t !== null && t.data !== "&" ? t : null),
                t !== null &&
                  ((e.memoizedState = {
                    dehydrated: t,
                    treeContext: $n !== null ? { id: Ke, overflow: Je } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = p0(t)),
                  (n.return = e),
                  (e.child = n),
                  (_t = e),
                  (st = null)))
              : (t = null),
            t === null)
          )
            throw Fn(e);
          return (Bs(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
        }
        return (
          (i = l.children),
          (l = l.fallback),
          a
            ? (Qn(),
              (a = e.mode),
              (i = wo({ mode: "hidden", children: i }, a)),
              (l = pl(l, a, n, null)),
              (i.return = e),
              (l.return = e),
              (i.sibling = l),
              (e.child = i),
              (l = e.child),
              (l.memoizedState = mr(n)),
              (l.childLanes = pr(t, u, n)),
              (e.memoizedState = dr),
              ai(null, l))
            : (Xn(e), Es(e, i))
        );
      }
      var o = t.memoizedState;
      if (o !== null) {
        var f = o.dehydrated;
        if (f !== null) return Sv(t, e, i, u, l, f, o, n);
      }
      return a
        ? (Qn(),
          (a = l.fallback),
          (i = e.mode),
          (o = t.child),
          (f = o.sibling),
          (l = fn(o, { mode: "hidden", children: l.children })),
          (l.subtreeFlags = o.subtreeFlags & 1206910976),
          f !== null
            ? (a = fn(f, a))
            : ((a = pl(a, i, n, null)), (a.flags |= 2)),
          (a.return = e),
          (l.return = e),
          (l.sibling = a),
          (e.child = l),
          ai(null, l),
          (l = e.child),
          (a = t.child.memoizedState),
          a === null
            ? (a = mr(n))
            : ((i = a.cachePool),
              i !== null
                ? ((o = zt._currentValue),
                  (i = i.parent !== o ? { parent: o, pool: o } : i))
                : (i = b0()),
              (a = { baseLanes: a.baseLanes | n, cachePool: i })),
          (l.memoizedState = a),
          (l.childLanes = pr(t, u, n)),
          (e.memoizedState = dr),
          ai(t.child, l))
        : (Xn(e),
          (n = t.child),
          (t = n.sibling),
          (n = fn(n, { mode: "visible", children: l.children })),
          (n.return = e),
          (n.sibling = null),
          t !== null &&
            ((u = e.deletions),
            u === null ? ((e.deletions = [t]), (e.flags |= 16)) : u.push(t)),
          (e.child = n),
          (e.memoizedState = null),
          n);
    }
    function Es(t, e) {
      return (
        (e = wo({ mode: "visible", children: e }, t.mode)),
        (e.return = t),
        (t.child = e)
      );
    }
    function wo(t, e) {
      return ((t = le(22, t, null, e)), (t.lanes = 0), t);
    }
    function ru(t, e, n) {
      return (
        zl(e, t.child, null, n),
        (t = Es(e, e.pendingProps.children)),
        (t.flags |= 2),
        (e.memoizedState = null),
        t
      );
    }
    function Sv(t, e, n, l, a, i, u, o) {
      if (n)
        return e.flags & 256
          ? (Xn(e), (e.flags &= -257), ru(t, e, o))
          : e.memoizedState !== null
            ? (Qn(), (e.child = t.child), (e.flags |= 128), null)
            : (Qn(),
              (i = a.fallback),
              (u = e.mode),
              (a = wo({ mode: "visible", children: a.children }, u)),
              (i = pl(i, u, o, null)),
              (i.flags |= 2),
              (a.return = e),
              (i.return = e),
              (a.sibling = i),
              (e.child = a),
              zl(e, t.child, null, o),
              (a = e.child),
              (a.memoizedState = mr(o)),
              (a.childLanes = pr(t, l, o)),
              (e.memoizedState = dr),
              ai(null, a));
      if ((Xn(e), Bs(i))) {
        if (((l = i.nextSibling && i.nextSibling.dataset), l)) var f = l.dgst;
        return (
          (l = f),
          l !== "" &&
            ((a = Error(N(419))),
            (a.stack = ""),
            (a.digest = l),
            pi({ value: a, source: null, stack: null })),
          ru(t, e, o)
        );
      }
      if ((Tt || yl(t, e, o, !1), (l = (o & t.childLanes) !== 0), Tt || l)) {
        if (Wn.current !== null) return ru(t, e, o);
        if (
          ((l = ut),
          l !== null && ((a = jm(l, o)), a !== 0 && a !== u.retryLane))
        )
          throw ((u.retryLane = a), Ol(t, a), ae(l, t, a), Ts);
        return (jr(i) || co(), ru(t, e, o));
      }
      return jr(i)
        ? ((e.flags |= 192), (e.child = t.child), null)
        : ((t = u.treeContext),
          (st = Ne(i.nextSibling)),
          (_t = e),
          (V = !0),
          (Gn = null),
          (Me = !1),
          t !== null && g0(e, t),
          (e = Es(e, a.children)),
          (e.flags |= 134221824),
          e);
    }
    function Bd(t, e, n) {
      t.lanes |= e;
      var l = t.alternate;
      (l !== null && (l.lanes |= e), Eu(t.return, e, n));
    }
    function Yd(t) {
      for (var e = null; t !== null; ) {
        var n = t.alternate;
        (n !== null && Fu(n) === null && (e = t), (t = t.sibling));
      }
      return e;
    }
    function su(t, e, n, l, a, i) {
      var u = t.memoizedState;
      u === null
        ? (t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: n,
            tailMode: a,
            treeForkCount: i,
          })
        : ((u.isBackwards = e),
          (u.rendering = null),
          (u.renderingStartTime = 0),
          (u.last = l),
          (u.tail = n),
          (u.tailMode = a),
          (u.treeForkCount = i));
    }
    function xc(t) {
      var e = t.child;
      for (t.child = null; e !== null; ) {
        var n = e.sibling;
        ((e.sibling = t.child), (t.child = e), (e = n));
      }
    }
    function hr(t, e, n) {
      var l = e.pendingProps,
        a = l.revealOrder,
        i = l.tail;
      l = l.children;
      var u = qt.current;
      if (e.flags & 128) return (gi(e, u), null);
      var o = (u & 2) !== 0;
      if (
        (o ? ((u = (u & 1) | 2), (e.flags |= 128)) : (u &= 1),
        gi(e, u),
        a === "backwards" && t !== null
          ? (xc(t), Mt(t, e, l, n), xc(t))
          : Mt(t, e, l, n),
        (l = V ? mi : 0),
        !o && t !== null && (t.flags & 128) !== 0)
      )
        t: for (t = e.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && Bd(t, n, e);
          else if (t.tag === 19) Bd(t, n, e);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === e) break t;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) break t;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      switch (a) {
        case "backwards":
          ((n = Yd(e.child)),
            n === null
              ? ((a = e.child), (e.child = null))
              : ((a = n.sibling), (n.sibling = null), xc(e)),
            su(e, !0, a, null, i, l));
          break;
        case "unstable_legacy-backwards":
          for (n = null, a = e.child, e.child = null; a !== null; ) {
            if (((t = a.alternate), t !== null && Fu(t) === null)) {
              e.child = a;
              break;
            }
            ((t = a.sibling), (a.sibling = n), (n = a), (a = t));
          }
          su(e, !0, n, null, i, l);
          break;
        case "together":
          su(e, !1, null, null, void 0, l);
          break;
        case "independent":
          e.memoizedState = null;
          break;
        default:
          ((n = Yd(e.child)),
            n === null
              ? ((a = e.child), (e.child = null))
              : ((a = n.sibling), (n.sibling = null)),
            su(e, !1, a, n, i, l));
      }
      return e.child;
    }
    function jd(t, e, n) {
      var l = e.pendingProps;
      return (Hn(e, e.type, l.value), Mt(t, e, l.children, n), e.child);
    }
    function vn(t, e, n) {
      if (
        (t !== null && (e.dependencies = t.dependencies),
        (Pn |= e.lanes),
        (n & e.childLanes) === 0)
      )
        if (t !== null) {
          if ((yl(t, e, n, !1), (n & e.childLanes) === 0)) return null;
        } else return null;
      if (t !== null && e.child !== t.child) throw Error(N(153));
      if (e.child !== null) {
        for (
          t = e.child, n = fn(t, t.pendingProps), e.child = n, n.return = e;
          t.sibling !== null;

        )
          ((t = t.sibling),
            (n = n.sibling = fn(t, t.pendingProps)),
            (n.return = e));
        n.sibling = null;
      }
      return e.child;
    }
    function Ms(t, e) {
      return (t.lanes & e) !== 0
        ? !0
        : ((t = t.dependencies), !!(t !== null && Ku(t)));
    }
    function zv(t, e, n) {
      switch (e.tag) {
        case 3:
          (ju(e, e.stateNode.containerInfo),
            Hn(e, zt, t.memoizedState.cache),
            bl());
          break;
        case 27:
        case 5:
          Vc(e);
          break;
        case 4:
          ju(e, e.stateNode.containerInfo);
          break;
        case 10:
          Hn(e, e.type, e.memoizedProps.value);
          break;
        case 31:
          if (e.memoizedState !== null) return ((e.flags |= 128), ir(e), null);
          break;
        case 13:
          var l = e.memoizedState;
          if (l !== null) {
            if (l.dehydrated !== null) return (Xn(e), (e.flags |= 128), null);
            l = yl(t, e, n, !1);
            var a = e.child.childLanes;
            return l || (n & a) !== 0
              ? sp(t, e, n)
              : (Xn(e), (t = vn(t, e, n)), t !== null ? t.sibling : null);
          }
          Xn(e);
          break;
        case 19:
          if (e.flags & 128) return hr(t, e, n);
          if (
            ((a = (t.flags & 128) !== 0),
            (l = (n & e.childLanes) !== 0),
            l || (yl(t, e, n, !1), (l = (n & e.childLanes) !== 0)),
            a)
          ) {
            if (l) return hr(t, e, n);
            e.flags |= 128;
          }
          if (
            ((a = e.memoizedState),
            a !== null &&
              ((a.rendering = null), (a.tail = null), (a.lastEffect = null)),
            gi(e, qt.current),
            l)
          )
            break;
          return null;
        case 22:
          return ((e.lanes = 0), rp(t, e, n, e.pendingProps));
        case 24:
          Hn(e, zt, t.memoizedState.cache);
      }
      return vn(t, e, n);
    }
    function fp(t, e, n) {
      if (t !== null)
        if (t.memoizedProps !== e.pendingProps) Tt = !0;
        else {
          if (!Ms(t, n) && (e.flags & 128) === 0)
            return ((Tt = !1), zv(t, e, n));
          Tt = (t.flags & 131072) !== 0;
        }
      else ((Tt = !1), V && (e.flags & 1048576) !== 0 && h0(e, mi, e.index));
      switch (((e.lanes = 0), e.tag)) {
        case 16:
          t: {
            var l = e.pendingProps;
            if (((t = rl(e.elementType)), (e.type = t), typeof t == "function"))
              ls(t)
                ? ((l = El(t, l)), (e.tag = 1), (e = Hd(null, e, t, l, n)))
                : ((e.tag = 0), (e = fr(null, e, t, l, n)));
            else {
              if (t != null) {
                var a = t.$$typeof;
                if (a === Qr) {
                  ((e.tag = 11), (e = Cd(null, e, t, l, n)));
                  break t;
                } else if (a === Zr) {
                  ((e.tag = 14), (e = _d(null, e, t, l, n)));
                  break t;
                } else if (a === Ze) {
                  ((e.tag = 10), (e.type = t), (e = jd(null, e, n)));
                  break t;
                }
              }
              throw ((e = Gc(t) || t), Error(N(306, e, "")));
            }
          }
          return e;
        case 0:
          return fr(t, e, e.type, e.pendingProps, n);
        case 1:
          return ((l = e.type), (a = El(l, e.pendingProps)), Hd(t, e, l, a, n));
        case 3:
          t: {
            if ((ju(e, e.stateNode.containerInfo), t === null))
              throw Error(N(387));
            l = e.pendingProps;
            var i = e.memoizedState;
            ((a = i.element), nr(t, e), ni(e, l, null, n));
            var u = e.memoizedState;
            if (
              ((l = u.cache),
              Hn(e, zt, l),
              l !== i.cache && tr(e, [zt], n, !0),
              ei(),
              (l = u.element),
              i.isDehydrated)
            )
              if (
                ((i = { element: l, isDehydrated: !1, cache: u.cache }),
                (e.updateQueue.baseState = i),
                (e.memoizedState = i),
                e.flags & 256)
              ) {
                e = qd(t, e, l, n);
                break t;
              } else if (l !== a) {
                ((a = Ee(Error(N(424)), e)), pi(a), (e = qd(t, e, l, n)));
                break t;
              } else
                for (
                  t = e.stateNode.containerInfo,
                    t.nodeType === 9
                      ? (t = t.body)
                      : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                    st = Ne(t.firstChild),
                    _t = e,
                    V = !0,
                    Gn = null,
                    Me = !0,
                    n = S0(e, null, l, n),
                    e.child = n;
                  n;

                )
                  ((n.flags = (n.flags & -3) | 134221824), (n = n.sibling));
            else {
              if ((bl(), l === a)) {
                e = vn(t, e, n);
                break t;
              }
              Mt(t, e, l, n);
            }
            e = e.child;
          }
          return e;
        case 26:
          return (
            Ll(t, e),
            t === null
              ? (n = dm(e.type, null, e.pendingProps, null))
                ? (e.memoizedState = n)
                : V || (e.stateNode = t1(e.type, e.pendingProps, jn.current, e))
              : (e.memoizedState = dm(
                  e.type,
                  t.memoizedProps,
                  e.pendingProps,
                  t.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Vc(e),
            t === null &&
              V &&
              ((l = e.stateNode = s1(e.type, e.pendingProps, jn.current)),
              (_t = e),
              (Me = !0),
              (a = st),
              el(e.type) ? ((Gr = a), (st = Ne(l.firstChild))) : (st = a)),
            Mt(t, e, e.pendingProps.children, n),
            Ll(t, e),
            t === null && (e.flags |= 4194304),
            e.child
          );
        case 5:
          return (
            t === null &&
              V &&
              ((a = l = st) &&
                ((l = pb(l, e.type, e.pendingProps, Me)),
                l !== null
                  ? ((e.stateNode = l),
                    (_t = e),
                    (st = Ne(l.firstChild)),
                    (Me = !1),
                    (a = !0))
                  : (a = !1)),
              a || Fn(e)),
            Vc(e),
            (a = e.type),
            (i = e.pendingProps),
            (u = t !== null ? t.memoizedProps : null),
            (l = i.children),
            qr(a, i) ? (l = null) : u !== null && qr(a, u) && (e.flags |= 32),
            e.memoizedState !== null &&
              ((a = ds(t, e, fv, null, null, n)), (za._currentValue = a)),
            Ll(t, e),
            Mt(t, e, l, n),
            e.child
          );
        case 6:
          return (
            t === null &&
              V &&
              ((t = n = st) &&
                ((n = hb(n, e.pendingProps, Me)),
                n !== null
                  ? ((e.stateNode = n), (_t = e), (st = null), (t = !0))
                  : (t = !1)),
              t || Fn(e)),
            null
          );
        case 13:
          return sp(t, e, n);
        case 4:
          return (
            ju(e, e.stateNode.containerInfo),
            (l = e.pendingProps),
            t === null ? (e.child = zl(e, null, l, n)) : Mt(t, e, l, n),
            e.child
          );
        case 11:
          return Cd(t, e, e.type, e.pendingProps, n);
        case 7:
          return ((l = e.pendingProps), Ll(t, e), Mt(t, e, l, n), e.child);
        case 8:
          return (Mt(t, e, e.pendingProps.children, n), e.child);
        case 12:
          return (Mt(t, e, e.pendingProps.children, n), e.child);
        case 10:
          return jd(t, e, n);
        case 9:
          return (
            (a = e.type._context),
            (l = e.pendingProps.children),
            xl(e),
            (a = Ut(a)),
            (l = l(a)),
            (e.flags |= 1),
            Mt(t, e, l, n),
            e.child
          );
        case 14:
          return _d(t, e, e.type, e.pendingProps, n);
        case 15:
          return cp(t, e, e.type, e.pendingProps, n);
        case 19:
          return hr(t, e, n);
        case 31:
          return xv(t, e, n);
        case 22:
          return rp(t, e, n, e.pendingProps);
        case 24:
          return (
            xl(e),
            (l = Ut(zt)),
            t === null
              ? ((a = us()),
                a === null &&
                  ((a = ut),
                  (i = is()),
                  (a.pooledCache = i),
                  i.refCount++,
                  i !== null && (a.pooledCacheLanes |= n),
                  (a = i)),
                (e.memoizedState = { parent: l, cache: a }),
                cs(e),
                Hn(e, zt, a))
              : ((t.lanes & n) !== 0 && (nr(t, e), ni(e, null, null, n), ei()),
                (a = t.memoizedState),
                (i = e.memoizedState),
                a.parent !== l
                  ? ((a = { parent: l, cache: l }),
                    (e.memoizedState = a),
                    e.lanes === 0 &&
                      (e.memoizedState = e.updateQueue.baseState = a),
                    Hn(e, zt, l))
                  : ((l = i.cache),
                    Hn(e, zt, l),
                    l !== a.cache && tr(e, [zt], n, !0))),
            Mt(t, e, e.pendingProps.children, n),
            e.child
          );
        case 30:
          return (
            e.stateNode === null &&
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (l = e.pendingProps),
            l.name != null && l.name !== "auto"
              ? (e.flags |= t === null ? 18882560 : 18874368)
              : V && So(e),
            t !== null && t.memoizedProps.name !== l.name
              ? (e.flags |= 4194816)
              : Ll(t, e),
            Mt(t, e, l.children, n),
            e.child
          );
        case 29:
          throw e.pendingProps;
      }
      throw Error(N(156, e.tag));
    }
    function cn(t) {
      t.flags |= 4;
    }
    function Sc(t, e, n, l, a) {
      var i;
      if (
        ((i = (t.mode & 32) !== 0) &&
          (i =
            n === null
              ? hm(e, l)
              : hm(e, l) && (l.src !== n.src || l.srcSet !== n.srcSet)),
        i)
      ) {
        if (((t.flags |= 16777216), (a & 335544128) === a))
          if (t.stateNode.complete) t.flags |= 8192;
          else if (Gp()) t.flags |= 8192;
          else throw ((gl = Ju), os);
      } else t.flags &= -16777217;
    }
    function Gd(t, e) {
      if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
        t.flags &= -16777217;
      else if (((t.flags |= 16777216), !p1(e)))
        if (Gp()) t.flags |= 8192;
        else throw ((gl = Ju), os);
    }
    function fu(t, e) {
      (e !== null && (t.flags |= 4),
        t.flags & 16384 &&
          ((e = t.tag !== 22 ? qm() : 536870912), (t.lanes |= e), (ga |= e)));
    }
    function La(t, e) {
      if (!V)
        switch (t.tailMode) {
          case "visible":
            break;
          case "collapsed":
            for (var n = t.tail, l = null; n !== null; )
              (n.alternate !== null && (l = n), (n = n.sibling));
            l === null
              ? e || t.tail === null
                ? (t.tail = null)
                : (t.tail.sibling = null)
              : (l.sibling = null);
            break;
          default:
            for (e = t.tail, n = null; e !== null; )
              (e.alternate !== null && (n = e), (e = e.sibling));
            n === null ? (t.tail = null) : (n.sibling = null);
        }
    }
    function rt(t) {
      var e = t.alternate !== null && t.alternate.child === t.child,
        n = 0,
        l = 0;
      if (e)
        for (var a = t.child; a !== null; )
          ((n |= a.lanes | a.childLanes),
            (l |= a.subtreeFlags & 1206910976),
            (l |= a.flags & 1206910976),
            (a.return = t),
            (a = a.sibling));
      else
        for (a = t.child; a !== null; )
          ((n |= a.lanes | a.childLanes),
            (l |= a.subtreeFlags),
            (l |= a.flags),
            (a.return = t),
            (a = a.sibling));
      return ((t.subtreeFlags |= l), (t.childLanes = n), e);
    }
    function Tv(t, e, n) {
      var l = e.pendingProps;
      switch ((as(e), e.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (rt(e), null);
        case 1:
          return (rt(e), null);
        case 3:
          return (
            (n = e.stateNode),
            (l = null),
            t !== null && (l = t.memoizedState.cache),
            e.memoizedState.cache !== l && (e.flags |= 2048),
            dn(zt),
            da(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (t === null || t.child === null) &&
              (jl(e)
                ? cn(e)
                : t === null ||
                  (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                  ((e.flags |= 1024), gc())),
            rt(e),
            null
          );
        case 26:
          var a = e.type,
            i = e.memoizedState;
          return (
            t === null
              ? (cn(e),
                i !== null ? (rt(e), Gd(e, i)) : (rt(e), Sc(e, a, null, l, n)))
              : i
                ? i !== t.memoizedState
                  ? (cn(e), rt(e), Gd(e, i))
                  : (rt(e), (e.flags &= -16777217))
                : ((t = t.memoizedProps),
                  t !== l && cn(e),
                  rt(e),
                  Sc(e, a, t, l, n)),
            null
          );
        case 27:
          if (
            (Gu(e),
            (n = jn.current),
            (a = e.type),
            t !== null && e.stateNode != null)
          )
            t.memoizedProps !== l && cn(e);
          else {
            if (!l) {
              if (e.stateNode === null) throw Error(N(166));
              return (rt(e), (e.subtreeFlags &= -33554433), null);
            }
            ((t = $e.current),
              jl(e) ? md(e, t) : ((t = s1(a, l, n)), (e.stateNode = t), cn(e)));
          }
          return (rt(e), (e.subtreeFlags &= -33554433), null);
        case 5:
          if ((Gu(e), (a = e.type), t !== null && e.stateNode != null))
            t.memoizedProps !== l && cn(e);
          else {
            if (!l) {
              if (e.stateNode === null) throw Error(N(166));
              return (rt(e), (e.subtreeFlags &= -33554433), null);
            }
            if (((i = $e.current), jl(e))) md(e, i);
            else {
              var u = xi(jn.current);
              switch (i) {
                case 1:
                  i = u.createElementNS("http://www.w3.org/2000/svg", a);
                  break;
                case 2:
                  i = u.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    a,
                  );
                  break;
                default:
                  switch (a) {
                    case "svg":
                      i = u.createElementNS("http://www.w3.org/2000/svg", a);
                      break;
                    case "math":
                      i = u.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        a,
                      );
                      break;
                    case "script":
                      ((i = u.createElement("div")),
                        (i.innerHTML = "<script><\/script>"),
                        (i = i.removeChild(i.firstChild)));
                      break;
                    case "select":
                      ((i =
                        typeof l.is == "string"
                          ? u.createElement("select", { is: l.is })
                          : u.createElement("select")),
                        l.multiple
                          ? (i.multiple = !0)
                          : l.size && (i.size = l.size));
                      break;
                    default:
                      i =
                        typeof l.is == "string"
                          ? u.createElement(a, { is: l.is })
                          : u.createElement(a);
                  }
              }
              ((i[Rt] = e), (i[ue] = l));
              t: for (u = e.child; u !== null; ) {
                if (u.tag === 5 || u.tag === 6) i.appendChild(u.stateNode);
                else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                  ((u.child.return = u), (u = u.child));
                  continue;
                }
                if (u === e) break t;
                for (; u.sibling === null; ) {
                  if (u.return === null || u.return === e) break t;
                  u = u.return;
                }
                ((u.sibling.return = u.return), (u = u.sibling));
              }
              e.stateNode = i;
              t: switch ((Bt(i, a, l), a)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break t;
                case "img":
                  l = !0;
                  break t;
                default:
                  l = !1;
              }
              l && cn(e);
            }
          }
          return (
            rt(e),
            (e.subtreeFlags &= -33554433),
            Sc(
              e,
              e.type,
              t === null ? null : t.memoizedProps,
              e.pendingProps,
              n,
            ),
            null
          );
        case 6:
          if (t && e.stateNode != null) t.memoizedProps !== l && cn(e);
          else {
            if (typeof l != "string" && e.stateNode === null)
              throw Error(N(166));
            if (((t = jn.current), jl(e))) {
              if (
                ((t = e.stateNode),
                (n = e.memoizedProps),
                (l = null),
                (a = _t),
                a !== null)
              )
                switch (a.tag) {
                  case 27:
                  case 5:
                    l = a.memoizedProps;
                }
              ((t[Rt] = e),
                (t = !!(
                  t.nodeValue === n ||
                  (l !== null && l.suppressHydrationWarning === !0) ||
                  Ip(t.nodeValue, n)
                )),
                t || Fn(e, !0));
            } else
              ((t = xi(t).createTextNode(l)), (t[Rt] = e), (e.stateNode = t));
          }
          return (rt(e), null);
        case 31:
          if (((n = e.memoizedState), t === null || t.memoizedState !== null)) {
            if (((l = jl(e)), n !== null)) {
              if (t === null) {
                if (!l) throw Error(N(318));
                if (
                  ((t = e.memoizedState),
                  (t = t !== null ? t.dehydrated : null),
                  !t)
                )
                  throw Error(N(557));
                t[Rt] = e;
              } else
                (bl(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4));
              (rt(e), (t = !1));
            } else
              ((n = gc()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = n),
                (t = !0));
            if (!t) return e.flags & 256 ? (re(e), e) : (re(e), null);
            if ((e.flags & 128) !== 0) throw Error(N(558));
          }
          return (rt(e), null);
        case 13:
          if (
            ((l = e.memoizedState),
            t === null ||
              (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
          ) {
            if (((a = jl(e)), l !== null && l.dehydrated !== null)) {
              if (t === null) {
                if (!a) throw Error(N(318));
                if (
                  ((a = e.memoizedState),
                  (a = a !== null ? a.dehydrated : null),
                  !a)
                )
                  throw Error(N(317));
                a[Rt] = e;
              } else
                (bl(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4));
              (rt(e), (a = !1));
            } else
              ((a = gc()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = a),
                (a = !0));
            if (!a) return e.flags & 256 ? (re(e), e) : (re(e), null);
          }
          return (
            re(e),
            (e.flags & 128) !== 0
              ? ((e.lanes = n), e)
              : ((n = l !== null),
                (t = t !== null && t.memoizedState !== null),
                n &&
                  ((l = e.child),
                  (a = null),
                  l.alternate !== null &&
                    l.alternate.memoizedState !== null &&
                    l.alternate.memoizedState.cachePool !== null &&
                    (a = l.alternate.memoizedState.cachePool.pool),
                  (i = null),
                  l.memoizedState !== null &&
                    l.memoizedState.cachePool !== null &&
                    (i = l.memoizedState.cachePool.pool),
                  i !== a && (l.flags |= 2048)),
                n !== t && n && (e.child.flags |= 8192),
                fu(e, e.updateQueue),
                rt(e),
                null)
          );
        case 4:
          return (
            da(),
            t === null && Us(e.stateNode.containerInfo),
            (e.flags |= 67108864),
            rt(e),
            null
          );
        case 10:
          return (dn(e.type), rt(e), null);
        case 19:
          if ((ss(e), (l = e.memoizedState), l === null)) return (rt(e), null);
          if (((a = (e.flags & 128) !== 0), (i = l.rendering), i === null))
            if (a) La(l, !1);
            else {
              if (vt !== 0 || (t !== null && (t.flags & 128) !== 0))
                for (t = e.child; t !== null; ) {
                  if (((i = Fu(t)), i !== null)) {
                    for (
                      e.flags |= 128,
                        La(l, !1),
                        t = i.updateQueue,
                        e.updateQueue = t,
                        fu(e, t),
                        e.subtreeFlags = 0,
                        t = n,
                        n = e.child;
                      n !== null;

                    )
                      (m0(n, t), (n = n.sibling));
                    return (
                      gi(e, (qt.current & 1) | 2),
                      V && rn(e, l.treeForkCount),
                      e.child
                    );
                  }
                  t = t.sibling;
                }
              l.tail !== null &&
                de() > uo &&
                ((e.flags |= 128), (a = !0), La(l, !1), (e.lanes = 4194304));
            }
          else {
            if (!a)
              if (((t = Fu(i)), t !== null)) {
                if (
                  ((e.flags |= 128),
                  (a = !0),
                  (t = t.updateQueue),
                  (e.updateQueue = t),
                  fu(e, t),
                  La(l, !0),
                  l.tail === null &&
                    l.tailMode !== "collapsed" &&
                    l.tailMode !== "visible" &&
                    !i.alternate &&
                    !V)
                )
                  return (rt(e), null);
              } else
                2 * de() - l.renderingStartTime > uo &&
                  n !== 536870912 &&
                  ((e.flags |= 128), (a = !0), La(l, !1), (e.lanes = 4194304));
            l.isBackwards
              ? ((i.sibling = e.child), (e.child = i))
              : ((t = l.last),
                t !== null ? (t.sibling = i) : (e.child = i),
                (l.last = i));
          }
          if (l.tail !== null) {
            t = l.tail;
            t: {
              for (n = t; n !== null; ) {
                if (n.alternate !== null) {
                  n = !1;
                  break t;
                }
                n = n.sibling;
              }
              n = !0;
            }
            return (
              (l.rendering = t),
              (l.tail = t.sibling),
              (l.renderingStartTime = de()),
              (t.sibling = null),
              (i = qt.current),
              (i = a ? (i & 1) | 2 : i & 1),
              l.tailMode === "visible" || l.tailMode === "collapsed" || !n || V
                ? gi(e, i)
                : ((n = i), ft(Yt, e), ft(qt, n), Vt === null && (Vt = e)),
              V && rn(e, l.treeForkCount),
              t
            );
          }
          return (rt(e), null);
        case 22:
        case 23:
          return (
            re(e),
            rs(),
            (l = e.memoizedState !== null),
            t !== null
              ? (t.memoizedState !== null) !== l && (e.flags |= 8192)
              : l && (e.flags |= 8192),
            l
              ? (n & 536870912) !== 0 &&
                (e.flags & 128) === 0 &&
                (rt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
              : rt(e),
            (n = e.updateQueue),
            n !== null && fu(e, n.retryQueue),
            (n = null),
            t !== null &&
              t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (n = t.memoizedState.cachePool.pool),
            (l = null),
            e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (l = e.memoizedState.cachePool.pool),
            l !== n && (e.flags |= 2048),
            t !== null && Ht(hl),
            null
          );
        case 24:
          return (
            (n = null),
            t !== null && (n = t.memoizedState.cache),
            e.memoizedState.cache !== n && (e.flags |= 2048),
            dn(zt),
            rt(e),
            null
          );
        case 25:
          return null;
        case 30:
          return ((e.flags |= 33554432), rt(e), null);
      }
      throw Error(N(156, e.tag));
    }
    function Ev(t, e) {
      switch ((as(e), e.tag)) {
        case 1:
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 3:
          return (
            dn(zt),
            da(),
            (t = e.flags),
            (t & 65536) !== 0 && (t & 128) === 0
              ? ((e.flags = (t & -65537) | 128), e)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (Gu(e), null);
        case 31:
          if (e.memoizedState !== null) {
            if ((re(e), e.alternate === null)) throw Error(N(340));
            bl();
          }
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 13:
          if (
            (re(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
          ) {
            if (e.alternate === null) throw Error(N(340));
            bl();
          }
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 19:
          return (
            ss(e),
            (t = e.flags),
            t & 65536
              ? ((e.flags = (t & -65537) | 128),
                (t = e.memoizedState),
                t !== null && ((t.rendering = null), (t.tail = null)),
                (e.flags |= 4),
                e)
              : null
          );
        case 4:
          return (da(), null);
        case 10:
          return (dn(e.type), null);
        case 22:
        case 23:
          return (
            re(e),
            rs(),
            t !== null && Ht(hl),
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 24:
          return (dn(zt), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function dp(t, e) {
      switch ((as(e), e.tag)) {
        case 3:
          (dn(zt), da());
          break;
        case 26:
        case 27:
        case 5:
          Gu(e);
          break;
        case 4:
          da();
          break;
        case 31:
          e.memoizedState !== null && re(e);
          break;
        case 13:
          re(e);
          break;
        case 19:
          ss(e);
          break;
        case 10:
          dn(e.type);
          break;
        case 22:
        case 23:
          (re(e), rs(), t !== null && Ht(hl));
          break;
        case 24:
          dn(zt);
      }
    }
    function Ri(t, e) {
      try {
        var n = e.updateQueue,
          l = n !== null ? n.lastEffect : null;
        if (l !== null) {
          var a = l.next;
          n = a;
          do {
            if ((n.tag & t) === t) {
              l = void 0;
              var i = n.create,
                u = n.inst;
              ((l = i()), (u.destroy = l));
            }
            n = n.next;
          } while (n !== a);
        }
      } catch (o) {
        at(e, e.return, o);
      }
    }
    function In(t, e, n) {
      try {
        var l = e.updateQueue,
          a = l !== null ? l.lastEffect : null;
        if (a !== null) {
          var i = a.next;
          l = i;
          do {
            if ((l.tag & t) === t) {
              var u = l.inst,
                o = u.destroy;
              if (o !== void 0) {
                ((u.destroy = void 0), (a = e));
                var f = n,
                  h = o;
                try {
                  h();
                } catch (r) {
                  at(a, f, r);
                }
              }
            }
            l = l.next;
          } while (l !== i);
        }
      } catch (r) {
        at(e, e.return, r);
      }
    }
    function mp(t) {
      var e = t.updateQueue;
      if (e !== null) {
        var n = t.stateNode;
        try {
          T0(e, n);
        } catch (l) {
          at(t, t.return, l);
        }
      }
    }
    function pp(t, e, n) {
      ((n.props = El(t.type, t.memoizedProps)), (n.state = t.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (l) {
        at(t, e, l);
      }
    }
    function Xe(t, e) {
      try {
        var n = t.ref;
        if (n !== null) {
          switch (t.tag) {
            case 26:
            case 27:
            case 5:
              var l = t.stateNode;
              break;
            case 30:
              var a = t.stateNode,
                i = pn(t.memoizedProps, a);
              ((a.ref === null || a.ref.name !== i) && (a.ref = a1(i)),
                (l = a.ref));
              break;
            case 7:
              if (t.stateNode === null) {
                var u = new ve(t);
                (ie(t.child, !1, db, u, void 0, void 0), (t.stateNode = u));
              }
              l = t.stateNode;
              break;
            default:
              l = t.stateNode;
          }
          typeof n == "function" ? (t.refCleanup = n(l)) : (n.current = l);
        }
      } catch (o) {
        at(t, e, o);
      }
    }
    function Dt(t, e) {
      var n = t.ref,
        l = t.refCleanup;
      if (n !== null)
        if (typeof l == "function")
          try {
            l();
          } catch (a) {
            at(t, e, a);
          } finally {
            ((t.refCleanup = null),
              (t = t.alternate),
              t != null && (t.refCleanup = null));
          }
        else if (typeof n == "function")
          try {
            n(null);
          } catch (a) {
            at(t, e, a);
          }
        else n.current = null;
    }
    function eo(t, e) {
      if (
        (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
        t.alternate === null &&
        e !== null
      )
        for (var n = 0; n < e.length; n++) c1(t.stateNode, e[n]);
    }
    function Ld(t) {
      for (
        var e = t.return;
        e !== null && (ws(e) && c1(t.stateNode, e.stateNode), !Ns(e));

      )
        e = e.return;
    }
    function ii(t) {
      for (
        var e = t.return;
        e !== null && (ws(e) && mb(t.stateNode, e.stateNode), !Ns(e));

      )
        e = e.return;
    }
    function Ns(t) {
      return t.tag === 5 || t.tag === 3 || t.tag === 27;
    }
    function ws(t) {
      return t && t.tag === 7 && t.stateNode !== null;
    }
    function gr(t) {
      var e = t.type,
        n = t.memoizedProps,
        l = t.stateNode;
      try {
        t: switch (e) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            n.autoFocus && l.focus();
            break t;
          case "img":
            n.src ? (l.src = n.src) : n.srcSet && (l.srcset = n.srcSet);
        }
      } catch (a) {
        at(t, t.return, a);
      }
    }
    function zc(t, e, n) {
      try {
        var l = t.stateNode;
        (Jv(l, t.type, n, e), (l[ue] = e));
      } catch (a) {
        at(t, t.return, a);
      }
    }
    function hp(t) {
      return (
        t.tag === 5 ||
        t.tag === 3 ||
        t.tag === 26 ||
        (t.tag === 27 && el(t.type)) ||
        t.tag === 4
      );
    }
    function Tc(t) {
      t: for (;;) {
        for (; t.sibling === null; ) {
          if (t.return === null || hp(t.return)) return null;
          t = t.return;
        }
        for (
          t.sibling.return = t.return, t = t.sibling;
          t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

        ) {
          if (
            (t.tag === 27 && el(t.type)) ||
            t.flags & 2 ||
            t.child === null ||
            t.tag === 4
          )
            continue t;
          ((t.child.return = t), (t = t.child));
        }
        if (!(t.flags & 2)) return t.stateNode;
      }
    }
    function vr(t, e, n, l) {
      var a = t.tag;
      if (a === 5 || a === 6)
        ((a = t.stateNode),
          e
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === "HTML"
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(a, e)
            : ((e =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === "HTML"
                    ? n.ownerDocument.body
                    : n),
              e.appendChild(a),
              (n = n._reactRootContainer),
              n != null || e.onclick !== null || (e.onclick = ke)),
          eo(t, l),
          (J = !0));
      else if (
        a !== 4 &&
        (a === 27 &&
          (eo(t, l), (l = null), el(t.type) && ((n = t.stateNode), (e = null))),
        (t = t.child),
        t !== null)
      )
        for (vr(t, e, n, l), t = t.sibling; t !== null; )
          (vr(t, e, n, l), (t = t.sibling));
    }
    function no(t, e, n, l) {
      var a = t.tag;
      if (a === 5 || a === 6)
        ((a = t.stateNode),
          e ? n.insertBefore(a, e) : n.appendChild(a),
          eo(t, l),
          (J = !0));
      else if (
        a !== 4 &&
        (a === 27 && (eo(t, l), (l = null), el(t.type) && (n = t.stateNode)),
        (t = t.child),
        t !== null)
      )
        for (no(t, e, n, l), t = t.sibling; t !== null; )
          (no(t, e, n, l), (t = t.sibling));
    }
    function gp(t) {
      var e = t.stateNode,
        n = t.memoizedProps;
      try {
        for (var l = t.type, a = e.attributes; a.length; )
          e.removeAttributeNode(a[0]);
        (Bt(e, l, n), (e[Rt] = t), (e[ue] = n));
      } catch (i) {
        at(t, t.return, i);
      }
    }
    var lo = !1,
      se = null;
    function Vd(t) {
      (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (lo = !0);
    }
    var Qe = null;
    function Xd() {
      var t = Qe;
      return ((Qe = null), t);
    }
    var ne = 0;
    function Aa(t, e, n, l, a) {
      return ((ne = 0), vp(t.child, e, n, l, a));
    }
    function vp(t, e, n, l, a) {
      for (var i = !1; t !== null; ) {
        if (t.tag === 5) {
          var u = t.stateNode;
          if (l !== null) {
            var o = Br(u);
            (l.push(o), o.view && (i = !0));
          } else i || (Br(u).view && (i = !0));
          ((lo = !0), e1(u, ne === 0 ? e : e + "_" + ne, n), ne++);
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            ((t.tag === 30 && a) || (vp(t.child, e, n, l, a) && (i = !0)));
        t = t.sibling;
      }
      return i;
    }
    function We(t, e) {
      for (; t !== null; )
        (t.tag === 5
          ? n1(t.stateNode, t.memoizedProps)
          : (t.tag !== 22 || t.memoizedState === null) &&
            ((t.tag === 30 && e) || We(t.child, e)),
          (t = t.sibling));
    }
    function Ou(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (
            (t.tag !== 22 || t.memoizedState === null) &&
            (Ou(t),
            t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
          ) {
            var e = t.memoizedProps;
            if (e.name == null || e.name === "auto") throw Error(N(544));
            var n = e.name;
            ((e = xn(e.default, e.share)),
              e !== "none" && (Aa(t, n, e, null, !1) || We(t.child, !1)));
          }
          t = t.sibling;
        }
    }
    function br(t, e) {
      if (t.tag === 30) {
        var n = t.stateNode,
          l = t.memoizedProps,
          a = pn(l, n),
          i = xn(l.default, n.paired ? l.share : l.enter);
        i !== "none"
          ? Aa(t, a, i, null, !1)
            ? (Ou(t), n.paired || e || va(t, l.onEnter))
            : We(t.child, !1)
          : Ou(t);
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null; ) (br(t, e), (t = t.sibling));
      else Ou(t);
    }
    function yr(t) {
      if (se !== null && se.size !== 0) {
        var e = se;
        if ((t.subtreeFlags & 18874368) !== 0)
          for (t = t.child; t !== null; ) {
            if (t.tag !== 22 || t.memoizedState === null) {
              if (t.tag === 30 && (t.flags & 18874368) !== 0) {
                var n = t.memoizedProps,
                  l = n.name;
                if (l != null && l !== "auto") {
                  var a = e.get(l);
                  if (a !== void 0) {
                    var i = xn(n.default, n.share);
                    if (
                      (i !== "none" &&
                        (Aa(t, l, i, null, !1)
                          ? ((i = t.stateNode),
                            (a.paired = i),
                            (i.paired = a),
                            va(t, n.onShare))
                          : We(t.child, !1)),
                      e.delete(l),
                      e.size === 0)
                    )
                      break;
                  }
                }
              }
              yr(t);
            }
            t = t.sibling;
          }
      }
    }
    function xr(t) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          n = pn(e, t.stateNode),
          l = se !== null ? se.get(n) : void 0,
          a = xn(e.default, l !== void 0 ? e.share : e.exit);
        (a !== "none" &&
          (Aa(t, n, a, null, !1)
            ? l !== void 0
              ? ((a = t.stateNode),
                (l.paired = a),
                (a.paired = l),
                se.delete(n),
                va(t, e.onShare))
              : va(t, e.onExit)
            : We(t.child, !1)),
          se !== null && yr(t));
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null; ) (xr(t), (t = t.sibling));
      else se !== null && yr(t);
    }
    function bp(t) {
      for (t = t.child; t !== null; ) {
        if (t.tag === 30) {
          var e = t.memoizedProps,
            n = pn(e, t.stateNode);
          ((e = xn(e.default, e.update)),
            (t.flags &= -5),
            e !== "none" && Aa(t, n, e, (t.memoizedState = []), !1));
        } else (t.subtreeFlags & 33554432) !== 0 && bp(t);
        t = t.sibling;
      }
    }
    function Sr(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.stateNode;
              e.paired !== null && ((e.paired = null), We(t.child, !1));
            }
            Sr(t);
          }
          t = t.sibling;
        }
    }
    function Cu(t) {
      if (t.tag === 30) ((t.stateNode.paired = null), We(t.child, !1), Sr(t));
      else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null; ) (Cu(t), (t = t.sibling));
      else Sr(t);
    }
    function yp(t) {
      for (t = t.child; t !== null; )
        (t.tag === 30
          ? We(t.child, !1)
          : (t.subtreeFlags & 33554432) !== 0 && yp(t),
          (t = t.sibling));
    }
    function As(t, e, n, l, a, i, u) {
      for (var o = !1; e !== null; ) {
        if (e.tag === 5) {
          var f = e.stateNode;
          if (i !== null && ne < i.length) {
            var h = i[ne],
              r = Br(f);
            (h.view || r.view) && (o = !0);
            var s;
            if ((s = (t.flags & 4) === 0))
              if (r.clip) s = !0;
              else {
                s = h.rect;
                var m = r.rect;
                s =
                  s.y !== m.y ||
                  s.x !== m.x ||
                  s.height !== m.height ||
                  s.width !== m.width;
              }
            (s && (t.flags |= 4),
              r.abs
                ? (r = !h.abs)
                : ((h = h.rect),
                  (r = r.rect),
                  (r = h.height !== r.height || h.width !== r.width)),
              r && (t.flags |= 32));
          } else t.flags |= 32;
          ((t.flags & 4) !== 0 && e1(f, ne === 0 ? n : n + "_" + ne, a),
            (o && (t.flags & 4) !== 0) ||
              (Qe === null && (Qe = []),
              Qe.push(f, ne === 0 ? l : l + "_" + ne, e.memoizedProps)),
            ne++);
        } else
          (e.tag !== 22 || e.memoizedState === null) &&
            (e.tag === 30 && u
              ? (t.flags |= e.flags & 32)
              : As(t, e.child, n, l, a, i, u) && (o = !0));
        e = e.sibling;
      }
      return o;
    }
    function xp(t, e) {
      for (t = t.child; t !== null; ) {
        if (t.tag === 30) {
          var n = t.memoizedProps,
            l = t.stateNode,
            a = pn(n, l),
            i = xn(n.default, n.update);
          if (e) {
            l = l.clones;
            var u = l === null ? null : l.map(tb);
          } else ((u = t.memoizedState), (t.memoizedState = null));
          l = t;
          var o = t.child;
          ((ne = 0),
            (a = As(l, o, a, a, i, u, !1)),
            (t.flags & 4) !== 0 && a && (e || va(t, n.onUpdate)));
        } else (t.subtreeFlags & 33554432) !== 0 && xp(t, e);
        t = t.sibling;
      }
    }
    var At = !1,
      P = !1,
      Ge = !1,
      Ec = !1,
      Qd = typeof WeakSet == "function" ? WeakSet : Set,
      Ot = null,
      Le = !1,
      $a = !1,
      ao = !1,
      zr = !1;
    function Mv(t, e, n) {
      if (((t = t.containerInfo), (Ur = Ta), (t = i0(t)), ts(t))) {
        if ("selectionStart" in t)
          var l = { start: t.selectionStart, end: t.selectionEnd };
        else
          t: {
            l = ((l = t.ownerDocument) && l.defaultView) || window;
            var a = l.getSelection && l.getSelection();
            if (a && a.rangeCount !== 0) {
              l = a.anchorNode;
              var i = a.anchorOffset,
                u = a.focusNode;
              a = a.focusOffset;
              try {
                (l.nodeType, u.nodeType);
              } catch {
                l = null;
                break t;
              }
              var o = 0,
                f = -1,
                h = -1,
                r = 0,
                s = 0,
                m = t,
                g = null;
              e: for (;;) {
                for (
                  var S;
                  m !== l || (i !== 0 && m.nodeType !== 3) || (f = o + i),
                    m !== u || (a !== 0 && m.nodeType !== 3) || (h = o + a),
                    m.nodeType === 3 && (o += m.nodeValue.length),
                    (S = m.firstChild) !== null;

                )
                  ((g = m), (m = S));
                for (;;) {
                  if (m === t) break e;
                  if (
                    (g === l && ++r === i && (f = o),
                    g === u && ++s === a && (h = o),
                    (S = m.nextSibling) !== null)
                  )
                    break;
                  ((m = g), (g = m.parentNode));
                }
                m = S;
              }
              l = f === -1 || h === -1 ? null : { start: f, end: h };
            } else l = null;
          }
        l = l || { start: 0, end: 0 };
      } else l = null;
      for (
        Hr = { focusedElem: t, selectionRange: l },
          Ta = !1,
          n = (n & 335544064) === n,
          Ot = e,
          e = n ? 9270 : 1024;
        Ot !== null;

      ) {
        if (((t = Ot), n && ((l = t.deletions), l !== null)))
          for (i = 0; i < l.length; i++) n && xr(l[i]);
        if (t.alternate === null && (t.flags & 2) !== 0) (n && Vd(t), du(n));
        else {
          if (t.tag === 22) {
            if (((l = t.alternate), t.memoizedState !== null)) {
              (l !== null && l.memoizedState === null && n && xr(l), du(n));
              continue;
            } else if (l !== null && l.memoizedState !== null) {
              (n && Vd(t), du(n));
              continue;
            }
          }
          ((l = t.child),
            (t.subtreeFlags & e) !== 0 && l !== null
              ? ((l.return = t), (Ot = l))
              : (n && bp(t), du(n)));
        }
      }
      se = null;
    }
    function du(t) {
      for (; Ot !== null; ) {
        var e = Ot,
          n = t,
          l = e.alternate,
          a = e.flags;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((a & 1024) !== 0 && l !== null) {
              ((n = void 0), (a = l.memoizedProps), (l = l.memoizedState));
              var i = e.stateNode;
              try {
                var u = El(e.type, a);
                ((n = i.getSnapshotBeforeUpdate(u, l)),
                  (i.__reactInternalSnapshotBeforeUpdate = n));
              } catch (o) {
                at(e, e.return, o);
              }
            }
            break;
          case 3:
            if ((a & 1024) !== 0) {
              if (((l = e.stateNode.containerInfo), (n = l.nodeType), n === 9))
                Yr(l);
              else if (n === 1)
                switch (l.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    Yr(l);
                    break;
                  default:
                    l.textContent = "";
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            n &&
              l !== null &&
              ((n = pn(l.memoizedProps, l.stateNode)),
              (a = e.memoizedProps),
              (a = xn(a.default, a.update)),
              a !== "none" && Aa(l, n, a, (l.memoizedState = []), !0));
            break;
          default:
            if ((a & 1024) !== 0) throw Error(N(163));
        }
        if (((l = e.sibling), l !== null)) {
          ((l.return = e.return), (Ot = l));
          break;
        }
        Ot = e.return;
      }
    }
    function Sp(t, e, n) {
      var l = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (Ve(t, n), l & 4 && Ri(5, n));
          break;
        case 1:
          if ((Ve(t, n), l & 4))
            if (((t = n.stateNode), e === null))
              try {
                t.componentDidMount();
              } catch (u) {
                at(n, n.return, u);
              }
            else {
              var a = El(n.type, e.memoizedProps);
              e = e.memoizedState;
              try {
                t.componentDidUpdate(
                  a,
                  e,
                  t.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (u) {
                at(n, n.return, u);
              }
            }
          (l & 64 && mp(n), l & 512 && Xe(n, n.return));
          break;
        case 3:
          if ((Ve(t, n), l & 64 && ((t = n.updateQueue), t !== null))) {
            if (((e = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  e = n.child.stateNode;
                  break;
                case 1:
                  e = n.child.stateNode;
              }
            try {
              T0(t, e);
            } catch (u) {
              at(n, n.return, u);
            }
          }
          break;
        case 27:
          e === null && l & 4 && gp(n);
        case 26:
        case 5:
          (Ve(t, n), e === null && l & 4 && gr(n), l & 512 && Xe(n, n.return));
          break;
        case 12:
          Ve(t, n);
          break;
        case 31:
          (Ve(t, n), l & 4 && Mp(t, n));
          break;
        case 13:
          (Ve(t, n),
            l & 4 && Np(t, n),
            l & 64 &&
              ((t = n.memoizedState),
              t !== null &&
                ((t = t.dehydrated),
                t !== null && ((n = Bv.bind(null, n)), gb(t, n)))));
          break;
        case 22:
          if (((l = n.memoizedState !== null || At), !l)) {
            var i = (e !== null && e.memoizedState !== null) || P;
            ((e = At),
              (a = P),
              (At = l),
              (P = i) && !a
                ? ((l = 2),
                  (n.subtreeFlags & 8772) !== 0 && (l |= 1),
                  Oe(t, n, l))
                : Ve(t, n),
              (At = e),
              (P = a));
          }
          break;
        case 30:
          (Ve(t, n), l & 512 && Xe(n, n.return));
          break;
        case 7:
          l & 512 && Xe(n, n.return);
        default:
          Ve(t, n);
      }
    }
    function Tr(t, e) {
      for (t = t.child; t !== null; ) (zp(t, e), (t = t.sibling));
    }
    function zp(t, e) {
      switch (t.tag) {
        case 5:
        case 26:
          try {
            var n = t.stateNode;
            if (e) {
              var l = n.style;
              typeof l.setProperty == "function"
                ? l.setProperty("display", "none", "important")
                : (l.display = "none");
            } else {
              var a = t.stateNode,
                i = t.memoizedProps.style,
                u = i != null && i.hasOwnProperty("display") ? i.display : null;
              a.style.display =
                u == null || typeof u == "boolean" ? "" : ("" + u).trim();
            }
          } catch (f) {
            at(t, t.return, f);
          }
          Er(t, e);
          break;
        case 6:
          try {
            ((t.stateNode.nodeValue = e ? "" : t.memoizedProps), (J = !0));
          } catch (f) {
            at(t, t.return, f);
          }
          break;
        case 18:
          try {
            var o = t.stateNode;
            e ? um(o, !0) : um(t.stateNode, !1);
          } catch (f) {
            at(t, t.return, f);
          }
          break;
        case 22:
        case 23:
          t.memoizedState === null && Tr(t, e);
          break;
        default:
          Tr(t, e);
      }
    }
    function Er(t, e) {
      if (t.subtreeFlags & 67108864)
        for (t = t.child; t !== null; ) {
          t: {
            var n = t,
              l = e;
            switch (n.tag) {
              case 4:
                zp(n, l);
                break t;
              case 22:
                n.memoizedState === null && Er(n, l);
                break t;
              default:
                Er(n, l);
            }
          }
          t = t.sibling;
        }
    }
    function Tp(t) {
      var e = t.alternate;
      (e !== null && ((t.alternate = null), Tp(e)),
        (t.child = null),
        (t.deletions = null),
        (t.sibling = null),
        t.tag === 5 && ((e = t.stateNode), e !== null && ho(e)),
        (t.stateNode = null),
        (t.return = null),
        (t.dependencies = null),
        (t.memoizedProps = null),
        (t.memoizedState = null),
        (t.pendingProps = null),
        (t.stateNode = null),
        (t.updateQueue = null));
    }
    var mt = null,
      te = !1;
    function Ae(t, e, n) {
      for (n = n.child; n !== null; ) (Ep(t, e, n), (n = n.sibling));
    }
    function Ep(t, e, n) {
      if (me && typeof me.onCommitFiberUnmount == "function")
        try {
          me.onCommitFiberUnmount(Ni, n);
        } catch {}
      switch (n.tag) {
        case 26:
          (P || Dt(n, e),
            Ae(t, e, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                !P &&
                ((n = n.stateNode), n.parentNode.removeChild(n)));
          break;
        case 27:
          (P || Dt(n, e), ii(n));
          var l = mt,
            a = te;
          (el(n.type) && ((mt = n.stateNode), (te = !1)),
            Ae(t, e, n),
            f1(n.stateNode, n.type, n.memoizedProps),
            (mt = l),
            (te = a));
          break;
        case 5:
          (P || Dt(n, e), ii(n));
        case 6:
          if (
            (n.tag === 6 && ii(n),
            (l = mt),
            (a = te),
            (mt = null),
            Ae(t, e, n),
            (mt = l),
            (te = a),
            mt !== null)
          )
            if (te)
              try {
                ((mt.nodeType === 9
                  ? mt.body
                  : mt.nodeName === "HTML"
                    ? mt.ownerDocument.body
                    : mt
                ).removeChild(n.stateNode),
                  (J = !0));
              } catch (i) {
                at(n, e, i);
              }
            else
              try {
                (mt.removeChild(n.stateNode), (J = !0));
              } catch (i) {
                at(n, e, i);
              }
          break;
        case 18:
          mt !== null &&
            (te
              ? ((t = mt),
                im(
                  t.nodeType === 9
                    ? t.body
                    : t.nodeName === "HTML"
                      ? t.ownerDocument.body
                      : t,
                  n.stateNode,
                ),
                Ea(t))
              : im(mt, n.stateNode));
          break;
        case 4:
          ((l = mt),
            (a = te),
            (mt = n.stateNode.containerInfo),
            (te = !0),
            Ae(t, e, n),
            (mt = l),
            (te = a));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (In(2, n, e), P || In(4, n, e), Ae(t, e, n));
          break;
        case 1:
          (P ||
            (Dt(n, e),
            (l = n.stateNode),
            typeof l.componentWillUnmount == "function" && pp(n, e, l)),
            Ae(t, e, n));
          break;
        case 21:
          Ae(t, e, n);
          break;
        case 22:
          ((P = (l = P) || n.memoizedState !== null), Ae(t, e, n), (P = l));
          break;
        case 30:
          (Dt(n, e), Ae(t, e, n));
          break;
        case 7:
          (P || Dt(n, e), Ae(t, e, n));
          break;
        default:
          Ae(t, e, n);
      }
    }
    function Mp(t, e) {
      if (
        e.memoizedState === null &&
        ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
      ) {
        t = t.dehydrated;
        try {
          Ea(t);
        } catch (n) {
          at(e, e.return, n);
        }
      }
    }
    function Np(t, e) {
      if (
        e.memoizedState === null &&
        ((t = e.alternate),
        t !== null &&
          ((t = t.memoizedState),
          t !== null && ((t = t.dehydrated), t !== null)))
      )
        try {
          Ea(t);
        } catch (n) {
          at(e, e.return, n);
        }
    }
    function Nv(t) {
      switch (t.tag) {
        case 31:
        case 13:
        case 19:
          var e = t.stateNode;
          return (e === null && (e = t.stateNode = new Qd()), e);
        case 22:
          return (
            (t = t.stateNode),
            (e = t._retryCache),
            e === null && (e = t._retryCache = new Qd()),
            e
          );
        default:
          throw Error(N(435, t.tag));
      }
    }
    function mu(t, e) {
      var n = Nv(t);
      e.forEach(function (l) {
        if (!n.has(l)) {
          n.add(l);
          var a = Yv.bind(null, t, l);
          l.then(a, a);
        }
      });
    }
    function kt(t, e, n) {
      var l = e.deletions;
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var i = l[a],
            u = t,
            o = e,
            f = o;
          t: for (; f !== null; ) {
            switch (f.tag) {
              case 27:
                if (el(f.type)) {
                  ((mt = f.stateNode), (te = !1));
                  break t;
                }
                break;
              case 5:
                ((mt = f.stateNode), (te = !1));
                break t;
              case 3:
              case 4:
                ((mt = f.stateNode.containerInfo), (te = !0));
                break t;
            }
            f = f.return;
          }
          if (mt === null) throw Error(N(160));
          (Ep(u, o, i),
            (mt = null),
            (te = !1),
            (u = i.alternate),
            u !== null && (u.return = null),
            (i.return = null));
        }
      if (e.subtreeFlags & 13886)
        for (e = e.child; e !== null; ) (wp(e, t, n), (e = e.sibling));
    }
    var Ce = null;
    function wp(t, e, n) {
      var l = t.alternate,
        a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            a & 4 &&
            ((l = t.updateQueue),
            (l = l !== null ? l.events : null),
            l !== null)
          )
            for (var i = 0; i < l.length; i++) {
              var u = l[i];
              u.ref.impl = u.nextImpl;
            }
          (kt(e, t, n),
            Kt(t),
            a & 4 && (In(3, t, t.return), Ri(3, t), In(5, t, t.return)));
          break;
        case 1:
          (kt(e, t, n),
            Kt(t),
            a & 512 && (P || l === null || Dt(l, l.return)),
            a & 64 &&
              At &&
              ((t = t.updateQueue),
              t !== null &&
                ((e = t.callbacks),
                e !== null &&
                  ((n = t.shared.hiddenCallbacks),
                  (t.shared.hiddenCallbacks = n === null ? e : n.concat(e))))));
          break;
        case 26:
          if (
            ((i = Ce),
            kt(e, t, n),
            Kt(t),
            a & 512 && (P || l === null || Dt(l, l.return)),
            a & 4)
          )
            if (
              ((a = l !== null ? l.memoizedState : null),
              (n = t.memoizedState),
              l === null)
            )
              if (n === null)
                if (t.stateNode === null)
                  if (At)
                    t.stateNode = t1(
                      t.type,
                      t.memoizedProps,
                      e.containerInfo,
                      t,
                    );
                  else {
                    t: {
                      ((e = t.type),
                        (n = t.memoizedProps),
                        (a = i.ownerDocument || i));
                      e: switch (e) {
                        case "title":
                          ((l = a.getElementsByTagName("title")[0]),
                            (!l ||
                              l[Oi] ||
                              l[Rt] ||
                              l.namespaceURI === "http://www.w3.org/2000/svg" ||
                              l.hasAttribute("itemprop")) &&
                              ((l = a.createElement(e)),
                              a.head.insertBefore(
                                l,
                                a.querySelector("head > title"),
                              )),
                            Bt(l, e, n),
                            (l[Rt] = t),
                            Ct(l),
                            (e = l));
                          break t;
                        case "link":
                          if (
                            (i = pm("link", "href", a).get(e + (n.href || "")))
                          ) {
                            for (u = 0; u < i.length; u++)
                              if (
                                ((l = i[u]),
                                l.getAttribute("href") ===
                                  (n.href == null || n.href === ""
                                    ? null
                                    : n.href) &&
                                  l.getAttribute("rel") ===
                                    (n.rel == null ? null : n.rel) &&
                                  l.getAttribute("title") ===
                                    (n.title == null ? null : n.title) &&
                                  l.getAttribute("crossorigin") ===
                                    (n.crossOrigin == null
                                      ? null
                                      : n.crossOrigin))
                              ) {
                                i.splice(u, 1);
                                break e;
                              }
                          }
                          ((l = a.createElement(e)),
                            Bt(l, e, n),
                            a.head.appendChild(l));
                          break;
                        case "meta":
                          if (
                            (i = pm("meta", "content", a).get(
                              e + (n.content || ""),
                            ))
                          ) {
                            for (u = 0; u < i.length; u++)
                              if (
                                ((l = i[u]),
                                l.getAttribute("content") ===
                                  (n.content == null ? null : "" + n.content) &&
                                  l.getAttribute("name") ===
                                    (n.name == null ? null : n.name) &&
                                  l.getAttribute("property") ===
                                    (n.property == null ? null : n.property) &&
                                  l.getAttribute("http-equiv") ===
                                    (n.httpEquiv == null
                                      ? null
                                      : n.httpEquiv) &&
                                  l.getAttribute("charset") ===
                                    (n.charSet == null ? null : n.charSet))
                              ) {
                                i.splice(u, 1);
                                break e;
                              }
                          }
                          ((l = a.createElement(e)),
                            Bt(l, e, n),
                            a.head.appendChild(l));
                          break;
                        default:
                          throw Error(N(468, e));
                      }
                      ((l[Rt] = t), Ct(l), (e = l));
                    }
                    t.stateNode = e;
                  }
                else At || Lr(i, t.type, t.stateNode);
              else t.stateNode = mm(i, n, t.memoizedProps);
            else
              a !== n
                ? (a === null
                    ? ((e = l.stateNode),
                      e === null || P || e.parentNode.removeChild(e))
                    : a.count--,
                  n === null
                    ? At || Lr(i, t.type, t.stateNode)
                    : mm(i, n, t.memoizedProps))
                : n === null &&
                  t.stateNode !== null &&
                  zc(t, t.memoizedProps, l.memoizedProps);
          break;
        case 27:
          (kt(e, t, n),
            Kt(t),
            a & 512 && (P || l === null || Dt(l, l.return)),
            l !== null && a & 4 && zc(t, t.memoizedProps, l.memoizedProps));
          break;
        case 5:
          if (
            ((i = Ge),
            (Ge = !1),
            kt(e, t, n),
            (Ge = i),
            Kt(t),
            a & 512 && (P || l === null || Dt(l, l.return)),
            t.flags & 32)
          ) {
            e = t.stateNode;
            try {
              (pa(e, ""), (J = !0));
            } catch (r) {
              at(t, t.return, r);
            }
          }
          (a & 4 &&
            t.stateNode != null &&
            ((e = t.memoizedProps), zc(t, e, l !== null ? l.memoizedProps : e)),
            a & 1024 && (Ec = !0));
          break;
        case 6:
          if ((kt(e, t, n), Kt(t), a & 4)) {
            if (t.stateNode === null) throw Error(N(162));
            ((e = t.memoizedProps), (n = t.stateNode));
            try {
              ((n.nodeValue = e), (J = !0));
            } catch (r) {
              at(t, t.return, r);
            }
          }
          break;
        case 3:
          if (
            ((J = !1),
            (Uu = null),
            (i = Ce),
            (Ce = Si(e.containerInfo)),
            kt(e, t, n),
            (Ce = i),
            Kt(t),
            a & 4 && l !== null && l.memoizedState.isDehydrated)
          )
            try {
              Ea(e.containerInfo);
            } catch (r) {
              at(t, t.return, r);
            }
          (Ec && ((Ec = !1), Ap(t)), (J = !1));
          break;
        case 4:
          ((a = Ge),
            (Ge = At),
            (l = Ff()),
            (i = Ce),
            (Ce = Si(t.stateNode.containerInfo)),
            kt(e, t, n),
            Kt(t),
            (Ce = i),
            J && $a && (ao = !0),
            (J = l),
            (Ge = a));
          break;
        case 12:
          (kt(e, t, n), Kt(t));
          break;
        case 31:
          (kt(e, t, n),
            Kt(t),
            a & 4 &&
              ((e = t.updateQueue),
              e !== null && ((t.updateQueue = null), mu(t, e))));
          break;
        case 13:
          (kt(e, t, n),
            Kt(t),
            t.child.flags & 8192 &&
              (t.memoizedState !== null) !=
                (l !== null && l.memoizedState !== null) &&
              (Ao = de()),
            a & 4 &&
              ((e = t.updateQueue),
              e !== null && ((t.updateQueue = null), mu(t, e))));
          break;
        case 22:
          ((i = t.memoizedState !== null),
            (u = l !== null && l.memoizedState !== null));
          var o = At,
            f = P,
            h = Ge;
          ((At = o || i),
            (Ge = h || i),
            (P = f || u),
            kt(e, t, n),
            (P = f),
            (Ge = h),
            (At = o),
            Kt(t),
            a & 8192 &&
              ((e = t.stateNode),
              (e._visibility = i ? e._visibility & -2 : e._visibility | 1),
              !i ||
                l === null ||
                u ||
                At ||
                P ||
                ((e = u || P),
                (n = At),
                (l = P),
                (At = i || At),
                (P = e),
                On(t, 2),
                (At = n),
                (P = l)),
              (!i && Ge) || Tr(t, i)),
            a & 4 &&
              ((e = t.updateQueue),
              e !== null &&
                ((n = e.retryQueue),
                n !== null && ((e.retryQueue = null), mu(t, n)))));
          break;
        case 19:
          (kt(e, t, n),
            Kt(t),
            a & 4 &&
              ((e = t.updateQueue),
              e !== null && ((t.updateQueue = null), mu(t, e))));
          break;
        case 30:
          (a & 512 && (P || l === null || Dt(l, l.return)),
            (a = Ff()),
            (i = $a),
            (u = (n & 335544064) === n),
            (o = t.memoizedProps),
            ($a = u && xn(o.default, o.update) !== "none"),
            kt(e, t, n),
            Kt(t),
            u && l !== null && J && (t.flags |= 4),
            ($a = i),
            (J = a));
          break;
        case 21:
          break;
        case 7:
          (a & 512 && (P || l === null || Dt(l, l.return)),
            l && l.stateNode !== null && (l.stateNode._fragmentFiber = t));
        default:
          (kt(e, t, n), Kt(t));
      }
    }
    function Kt(t) {
      var e = t.flags;
      if (e & 2) {
        try {
          for (var n, l = t.return; l !== null; ) {
            if (hp(l)) {
              n = l;
              break;
            }
            l = l.return;
          }
          l = null;
          for (var a = t.return; a !== null; ) {
            if (ws(a)) {
              var i = a.stateNode;
              l === null ? (l = [i]) : l.push(i);
            }
            if (Ns(a)) break;
            a = a.return;
          }
          var u = l;
          if (n == null) throw Error(N(160));
          switch (n.tag) {
            case 27:
              var o = n.stateNode,
                f = Tc(t);
              no(t, f, o, u);
              break;
            case 5:
              var h = n.stateNode;
              n.flags & 32 && (pa(h, ""), (n.flags &= -33));
              var r = Tc(t);
              no(t, r, h, u);
              break;
            case 3:
            case 4:
              var s = n.stateNode.containerInfo,
                m = Tc(t);
              vr(t, m, s, u);
              break;
            default:
              throw Error(N(161));
          }
        } catch (g) {
          at(t, t.return, g);
        }
        t.flags &= -3;
      }
      e & 4096 && (t.flags &= -4097);
    }
    function Ap(t) {
      if (t.subtreeFlags & 1024)
        for (t = t.child; t !== null; ) {
          var e = t;
          (Ap(e),
            e.tag === 5 &&
              e.flags & 1024 &&
              ((e = e.stateNode), (Ta = !0), e.reset(), (Ta = !1)),
            (t = t.sibling));
        }
    }
    function Gl(t, e) {
      if (e.subtreeFlags & 9270)
        for (e = e.child; e !== null; ) (Op(e, t), (e = e.sibling));
      else xp(e, !1);
    }
    function Op(t, e) {
      var n = t.alternate;
      if (n === null) br(t, !1);
      else
        switch (t.tag) {
          case 3:
            if (((zr = Le = !1), Xd(), Gl(e, t), !Le && !ao)) {
              if (((t = Qe), t !== null))
                for (var l = 0; l < t.length; l += 3) {
                  n = t[l];
                  var a = t[l + 1];
                  (n1(n, t[l + 2]),
                    (n = n.ownerDocument.documentElement),
                    n !== null &&
                      n.animate(
                        { opacity: [0, 0], pointerEvents: ["none", "none"] },
                        {
                          duration: 0,
                          fill: "forwards",
                          pseudoElement: "::view-transition-group(" + a + ")",
                        },
                      ));
                }
              ((t = e.containerInfo),
                (t =
                  t.nodeType === 9
                    ? t.documentElement
                    : t.ownerDocument.documentElement),
                t !== null &&
                  t.style.viewTransitionName === "" &&
                  ((t.style.viewTransitionName = "none"),
                  t.animate(
                    { opacity: [0, 0], pointerEvents: ["none", "none"] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition-group(root)",
                    },
                  ),
                  t.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition",
                    },
                  )),
                (zr = !0));
            }
            Qe = null;
            break;
          case 5:
            Gl(e, t);
            break;
          case 4:
            ((l = Le), (Le = !1), Gl(e, t), Le && (ao = !0), (Le = l));
            break;
          case 22:
            t.memoizedState === null &&
              (n.memoizedState !== null ? br(t, !1) : Gl(e, t));
            break;
          case 30:
            ((l = Le), (a = Xd()), (Le = !1), Gl(e, t), Le && (t.flags |= 4));
            var i = t.memoizedProps,
              u = t.stateNode;
            ((e = pn(i, u)), (u = pn(n.memoizedProps, u)));
            var o = xn(i.default, i.update);
            (o === "none"
              ? (e = !1)
              : ((i = n.memoizedState),
                (n.memoizedState = null),
                (n = t.child),
                (ne = 0),
                (e = As(t, n, e, u, o, i, !0)),
                ne !== (i === null ? 0 : i.length) && (t.flags |= 32)),
              (t.flags & 4) !== 0 && e
                ? (va(t, t.memoizedProps.onUpdate), (Qe = a))
                : a !== null && (a.push.apply(a, Qe), (Qe = a)),
              (Le = (t.flags & 32) !== 0 ? !0 : l));
            break;
          default:
            Gl(e, t);
        }
    }
    function Ve(t, e) {
      if (e.subtreeFlags & 8772)
        for (e = e.child; e !== null; )
          (Sp(t, e.alternate, e), (e = e.sibling));
    }
    function On(t, e) {
      for (t = t.child; t !== null; ) {
        var n = t,
          l = e;
        switch (n.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (In(4, n, n.return), On(n, l));
            break;
          case 1:
            Dt(n, n.return);
            var a = n.stateNode;
            (typeof a.componentWillUnmount == "function" && pp(n, n.return, a),
              On(n, l));
            break;
          case 27:
            (l & 2) !== 0 && f1(n.stateNode, n.type, n.memoizedProps);
          case 5:
            (Dt(n, n.return), (n.tag !== 5 && n.tag !== 27) || ii(n), On(n, l));
            break;
          case 6:
            ii(n);
            break;
          case 26:
            (Dt(n, n.return),
              (a = n.stateNode),
              n.memoizedState !== null ||
                a === null ||
                P ||
                a.parentNode.removeChild(a),
              On(n, l));
            break;
          case 22:
            n.memoizedState === null && On(n, l);
            break;
          case 30:
            (Dt(n, n.return), On(n, l));
            break;
          case 7:
            Dt(n, n.return);
          default:
            On(n, l);
        }
        t = t.sibling;
      }
    }
    function Oe(t, e, n) {
      for (
        n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child;
        e !== null;

      ) {
        var l = e.alternate,
          a = t,
          i = e,
          u = i.flags,
          o = (n & 1) !== 0;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (Oe(a, i, n), Ri(4, i));
            break;
          case 1:
            if (
              (Oe(a, i, n),
              (l = i),
              (a = l.stateNode),
              typeof a.componentDidMount == "function")
            )
              try {
                a.componentDidMount();
              } catch (r) {
                at(l, l.return, r);
              }
            if (((l = i), (a = l.updateQueue), a !== null)) {
              var f = l.stateNode;
              try {
                var h = a.shared.hiddenCallbacks;
                if (h !== null)
                  for (
                    a.shared.hiddenCallbacks = null, a = 0;
                    a < h.length;
                    a++
                  )
                    z0(h[a], f);
              } catch (r) {
                at(l, l.return, r);
              }
            }
            (o && u & 64 && mp(i), Xe(i, i.return));
            break;
          case 27:
            (n & 2) !== 0 && gp(i);
          case 5:
            ((i.tag !== 5 && i.tag !== 27) || Ld(i),
              Oe(a, i, n),
              o && l === null && u & 4 && gr(i),
              Xe(i, i.return));
            break;
          case 6:
            Ld(i);
            break;
          case 26:
            ((f = i.stateNode),
              i.memoizedState !== null ||
                f === null ||
                At ||
                Lr(Si(f.ownerDocument), i.type, f),
              Oe(a, i, n),
              o && l === null && u & 4 && gr(i),
              Xe(i, i.return));
            break;
          case 12:
            Oe(a, i, n);
            break;
          case 31:
            (Oe(a, i, n), o && u & 4 && Mp(a, i));
            break;
          case 13:
            (Oe(a, i, n), o && u & 4 && Np(a, i));
            break;
          case 22:
            (i.memoizedState === null && Oe(a, i, n), Xe(i, i.return));
            break;
          case 30:
            (Oe(a, i, n), Xe(i, i.return));
            break;
          case 7:
            Xe(i, i.return);
          default:
            Oe(a, i, n);
        }
        e = e.sibling;
      }
    }
    function Os(t, e) {
      var n = null;
      (t !== null &&
        t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (n = t.memoizedState.cachePool.pool),
        (t = null),
        e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (t = e.memoizedState.cachePool.pool),
        t !== n && (t != null && t.refCount++, n != null && _i(n)));
    }
    function Cs(t, e) {
      ((t = null),
        e.alternate !== null && (t = e.alternate.memoizedState.cache),
        (e = e.memoizedState.cache),
        e !== t && (e.refCount++, t != null && _i(t)));
    }
    function ye(t, e, n, l) {
      var a = (n & 335544064) === n;
      if (e.subtreeFlags & (a ? 10262 : 10256))
        for (e = e.child; e !== null; ) (Cp(t, e, n, l), (e = e.sibling));
      else a && yp(e);
    }
    function Cp(t, e, n, l) {
      var a = (n & 335544064) === n;
      a &&
        e.alternate === null &&
        e.return !== null &&
        e.return.alternate !== null &&
        Cu(e);
      var i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (ye(t, e, n, l), i & 2048 && Ri(9, e));
          break;
        case 1:
          ye(t, e, n, l);
          break;
        case 3:
          (ye(t, e, n, l),
            a &&
              zr &&
              ((t = t.containerInfo),
              (t =
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t),
              t.style.viewTransitionName === "root" &&
                (t.style.viewTransitionName = ""),
              (t = t.ownerDocument.documentElement),
              t !== null &&
                t.style.viewTransitionName === "none" &&
                (t.style.viewTransitionName = "")),
            i & 2048 &&
              ((i = null),
              e.alternate !== null && (i = e.alternate.memoizedState.cache),
              (e = e.memoizedState.cache),
              e !== i && (e.refCount++, i != null && _i(i))));
          break;
        case 12:
          if (i & 2048) {
            (ye(t, e, n, l), (i = e.stateNode));
            try {
              var u = e.memoizedProps,
                o = u.id,
                f = u.onPostCommit;
              typeof f == "function" &&
                f(
                  o,
                  e.alternate === null ? "mount" : "update",
                  i.passiveEffectDuration,
                  -0,
                );
            } catch (h) {
              at(e, e.return, h);
            }
          } else ye(t, e, n, l);
          break;
        case 31:
          ye(t, e, n, l);
          break;
        case 13:
          ye(t, e, n, l);
          break;
        case 23:
          break;
        case 22:
          ((u = e.stateNode),
            (o = e.alternate),
            e.memoizedState !== null
              ? (a && o !== null && o.memoizedState === null && Cu(o),
                u._visibility & 2 ? ye(t, e, n, l) : ui(t, e))
              : (a && o !== null && o.memoizedState !== null && Cu(e),
                u._visibility & 2
                  ? ye(t, e, n, l)
                  : ((u._visibility |= 2),
                    Vl(t, e, n, l, (e.subtreeFlags & 10256) !== 0 || !1))),
            i & 2048 && Os(o, e));
          break;
        case 24:
          (ye(t, e, n, l), i & 2048 && Cs(e.alternate, e));
          break;
        case 30:
          (a &&
            ((i = e.alternate),
            i !== null && (We(i.child, !0), We(e.child, !0))),
            ye(t, e, n, l));
          break;
        default:
          ye(t, e, n, l);
      }
    }
    function Vl(t, e, n, l, a) {
      for (
        a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
        e !== null;

      ) {
        var i = t,
          u = e,
          o = n,
          f = l,
          h = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            (Vl(i, u, o, f, a), Ri(8, u));
            break;
          case 23:
            break;
          case 22:
            var r = u.stateNode;
            (u.memoizedState !== null
              ? r._visibility & 2
                ? Vl(i, u, o, f, a)
                : ui(i, u)
              : ((r._visibility |= 2), Vl(i, u, o, f, a)),
              a && h & 2048 && Os(u.alternate, u));
            break;
          case 24:
            (Vl(i, u, o, f, a), a && h & 2048 && Cs(u.alternate, u));
            break;
          default:
            Vl(i, u, o, f, a);
        }
        e = e.sibling;
      }
    }
    function ui(t, e) {
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) {
          var n = t,
            l = e,
            a = l.flags;
          switch (l.tag) {
            case 22:
              (ui(n, l), a & 2048 && Os(l.alternate, l));
              break;
            case 24:
              (ui(n, l), a & 2048 && Cs(l.alternate, l));
              break;
            default:
              ui(n, l);
          }
          e = e.sibling;
        }
    }
    var sl = 8192;
    function ol(t, e, n) {
      if (t.subtreeFlags & sl)
        for (t = t.child; t !== null; ) (_p(t, e, n), (t = t.sibling));
    }
    function _p(t, e, n) {
      switch (t.tag) {
        case 26:
          (ol(t, e, n),
            t.flags & sl &&
              (t.memoizedState !== null
                ? Cb(n, Ce, t.memoizedState, t.memoizedProps)
                : ((t = t.stateNode), (e & 335544128) === e && gm(n, t))));
          break;
        case 5:
          (ol(t, e, n),
            t.flags & sl &&
              ((t = t.stateNode), (e & 335544128) === e && gm(n, t)));
          break;
        case 3:
        case 4:
          var l = Ce;
          ((Ce = Si(t.stateNode.containerInfo)), ol(t, e, n), (Ce = l));
          break;
        case 22:
          t.memoizedState === null &&
            ((l = t.alternate),
            l !== null && l.memoizedState !== null
              ? ((l = sl), (sl = 16777216), ol(t, e, n), (sl = l))
              : ol(t, e, n));
          break;
        case 30:
          if (
            (t.flags & sl) !== 0 &&
            ((l = t.memoizedProps.name), l != null && l !== "auto")
          ) {
            var a = t.stateNode;
            ((a.paired = null), se === null && (se = new Map()), se.set(l, a));
          }
          ol(t, e, n);
          break;
        default:
          ol(t, e, n);
      }
    }
    function Dp(t) {
      var e = t.alternate;
      if (e !== null && ((t = e.child), t !== null)) {
        e.child = null;
        do ((e = t.sibling), (t.sibling = null), (t = e));
        while (t !== null);
      }
    }
    function Va(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var n = 0; n < e.length; n++) {
            var l = e[n];
            ((Ot = l), Up(l, t));
          }
        Dp(t);
      }
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) (Rp(t), (t = t.sibling));
    }
    function Rp(t) {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Va(t), t.flags & 2048 && In(9, t, t.return));
          break;
        case 3:
          Va(t);
          break;
        case 12:
          Va(t);
          break;
        case 22:
          var e = t.stateNode;
          t.memoizedState !== null &&
          e._visibility & 2 &&
          (t.return === null || t.return.tag !== 13)
            ? ((e._visibility &= -3), _u(t))
            : Va(t);
          break;
        default:
          Va(t);
      }
    }
    function _u(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var n = 0; n < e.length; n++) {
            var l = e[n];
            ((Ot = l), Up(l, t));
          }
        Dp(t);
      }
      for (t = t.child; t !== null; ) {
        switch (((e = t), e.tag)) {
          case 0:
          case 11:
          case 15:
            (In(8, e, e.return), _u(e));
            break;
          case 22:
            ((n = e.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), _u(e)));
            break;
          default:
            _u(e);
        }
        t = t.sibling;
      }
    }
    function Up(t, e) {
      for (; Ot !== null; ) {
        var n = Ot;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            In(8, n, e);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var l = n.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            _i(n.memoizedState.cache);
        }
        if (((l = n.child), l !== null)) ((l.return = n), (Ot = l));
        else
          t: for (n = t; Ot !== null; ) {
            l = Ot;
            var a = l.sibling,
              i = l.return;
            if ((Tp(l), l === n)) {
              Ot = null;
              break t;
            }
            if (a !== null) {
              ((a.return = i), (Ot = a));
              break t;
            }
            Ot = i;
          }
      }
    }
    var wv = {
        getCacheForType: function (t) {
          var e = Ut(zt),
            n = e.data.get(t);
          return (n === void 0 && ((n = t()), e.data.set(t, n)), n);
        },
        cacheSignal: function () {
          return Ut(zt).controller.signal;
        },
      },
      Av = typeof WeakMap == "function" ? WeakMap : Map,
      $ = 0,
      ut = null,
      Z = null,
      K = 0,
      nt = 0,
      oe = null,
      qn = !1,
      Oa = !1,
      _s = !1,
      bn = 0,
      vt = 0,
      Pn = 0,
      vl = 0,
      io = 0,
      fe = 0,
      ga = 0,
      oi = null,
      ee = null,
      Mr = !1,
      Ao = 0,
      Hp = 0,
      uo = 1 / 0,
      oo = null,
      Zn = null,
      pt = 0,
      De = null,
      Ml = null,
      Fe = 0,
      Nr = 0,
      wr = null,
      qp = null,
      ra = null,
      sa = null,
      fa = null,
      ci = 0,
      Du = null;
    function he() {
      return ($ & 2) !== 0 && K !== 0 ? K & -K : B.T !== null ? Rs() : Gm();
    }
    function Bp() {
      if (fe === 0)
        if ((K & 536870912) === 0 || V) {
          var t = tu;
          ((tu <<= 1), (tu & 3932160) === 0 && (tu = 262144), (fe = t));
        } else fe = 536870912;
      return ((t = Yt.current), t !== null && (t.flags |= 32), fe);
    }
    function va(t, e) {
      if (e != null) {
        var n = t.stateNode,
          l = n.ref;
        (l === null && (l = n.ref = a1(pn(t.memoizedProps, n))),
          sa === null && (sa = []),
          sa.push(e.bind(null, l)));
      }
    }
    function ae(t, e, n) {
      (((t === ut && (nt === 2 || nt === 9)) ||
        t.cancelPendingCommit !== null) &&
        (ba(t, 0), Bn(t, K, fe, !1)),
        Ai(t, n),
        (($ & 2) === 0 || t !== ut) &&
          (t === ut &&
            (($ & 2) === 0 && (vl |= n), vt === 4 && Bn(t, K, fe, !1)),
          Pe(t)));
    }
    function Yp(t, e, n) {
      if (($ & 6) !== 0) throw Error(N(327));
      var l = (!n && (e & 127) === 0 && (e & t.expiredLanes) === 0) || wi(t, e),
        a = l ? _v(t, e) : Mc(t, e, !0),
        i = l;
      do {
        if (a === 0) {
          Oa && !l && Bn(t, e, 0, !1);
          break;
        } else {
          if (((n = t.current.alternate), i && !Ov(n))) {
            ((a = Mc(t, e, !1)), (i = !1));
            continue;
          }
          if (a === 2) {
            if (((i = e), t.errorRecoveryDisabledLanes & i)) var u = 0;
            else
              ((u = t.pendingLanes & -536870913),
                (u = u !== 0 ? u : u & 536870912 ? 536870912 : 0));
            if (u !== 0) {
              e = u;
              t: {
                var o = t;
                a = oi;
                var f = o.current.memoizedState.isDehydrated;
                if (
                  (f && (ba(o, u).flags |= 256),
                  (u = Mc(o, u, !1)),
                  u !== 2 && u !== 6)
                ) {
                  if (_s && !f) {
                    ((o.errorRecoveryDisabledLanes |= i), (vl |= i), (a = 4));
                    break t;
                  }
                  ((i = ee),
                    (ee = a),
                    i !== null &&
                      (ee === null ? (ee = i) : ee.push.apply(ee, i)));
                }
                a = u;
              }
              if (((i = !1), a !== 2)) continue;
            }
          }
          if (a === 1) {
            (ba(t, 0), Bn(t, e, 0, !0));
            break;
          }
          t: {
            switch (((l = t), (i = a), i)) {
              case 0:
              case 1:
                throw Error(N(345));
              case 4:
                if ((e & 4194048) !== e && (e & 62914560) !== e) break;
              case 6:
                Bn(l, e, fe, !qn);
                break t;
              case 2:
                ee = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(N(329));
            }
            if ((e & 62914560) === e && ((a = Ao + 300 - de()), 10 < a)) {
              if ((Bn(l, e, fe, !qn), po(l, 0, !0) !== 0)) break t;
              ((Fe = e),
                (l.timeoutHandle = Hs(
                  Zd.bind(
                    null,
                    l,
                    n,
                    ee,
                    oo,
                    Mr,
                    e,
                    fe,
                    vl,
                    ga,
                    qn,
                    i,
                    "Throttled",
                    -0,
                    0,
                  ),
                  a,
                )));
              break t;
            }
            Zd(l, n, ee, oo, Mr, e, fe, vl, ga, qn, i, null, -0, 0);
          }
        }
        break;
      } while (!0);
      Pe(t);
    }
    function Zd(t, e, n, l, a, i, u, o, f, h, r, s, m, g) {
      t.timeoutHandle = -1;
      var S = e.subtreeFlags,
        T = (i & 335544064) === i;
      if (
        ((s = null),
        (T || S & 8192 || (S & 16785408) === 16785408) &&
          ((s = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: ke,
          }),
          (se = null),
          _p(e, i, s),
          T &&
            ((S = s),
            (T = t.containerInfo),
            (T = (T.nodeType === 9 ? T : T.ownerDocument)
              .__reactViewTransition),
            T != null &&
              (S.count++,
              (S.waitingForViewTransition = !0),
              (S = zi.bind(S)),
              T.finished.then(S, S))),
          (S =
            (i & 62914560) === i
              ? Ao - de()
              : (i & 4194048) === i
                ? Hp - de()
                : 0),
          (S = _b(s, S)),
          S !== null))
      ) {
        ((Fe = i),
          (t.cancelPendingCommit = S(
            Kd.bind(null, t, e, i, n, l, a, u, o, f, h, r, s, null, m, g),
          )),
          Bn(t, i, u, !h));
        return;
      }
      Kd(t, e, i, n, l, a, u, o, f, h, r, s);
    }
    function Ov(t) {
      for (var e = t; ; ) {
        var n = e.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          e.flags & 16384 &&
          ((n = e.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var l = 0; l < n.length; l++) {
            var a = n[l],
              i = a.getSnapshot;
            a = a.value;
            try {
              if (!ge(i(), a)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = e.child), e.subtreeFlags & 16384 && n !== null))
          ((n.return = e), (e = n));
        else {
          if (e === t) break;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) return !0;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      }
      return !0;
    }
    function Bn(t, e, n, l) {
      ((e = Hm(t, e)),
        (e &= ~io),
        (e &= ~vl),
        (t.suspendedLanes |= e),
        (t.pingedLanes &= ~e),
        l && (t.warmLanes |= e),
        (l = t.expirationTimes));
      for (var a = e; 0 < a; ) {
        var i = 31 - pe(a),
          u = 1 << i;
        ((l[i] = -1), (a &= ~u));
      }
      n !== 0 && Bm(t, n, e);
    }
    function Oo() {
      return ($ & 6) === 0 ? (Ui(0, !1), !1) : !0;
    }
    function Ds() {
      if (Z !== null) {
        if (nt === 0) var t = Z.return;
        else ((t = Z), (sn = Cl = null), hs(t), (ua = null), (hi = 0), (t = Z));
        for (; t !== null; ) (dp(t.alternate, t), (t = t.return));
        Z = null;
      }
    }
    function ba(t, e) {
      var n = t.timeoutHandle;
      return (
        n !== -1 && ((t.timeoutHandle = -1), Wv(n)),
        (n = t.cancelPendingCommit),
        n !== null && ((t.cancelPendingCommit = null), n()),
        (Fe = 0),
        Ds(),
        (ut = t),
        (Z = n = fn(t.current, null)),
        (K = e),
        (nt = 0),
        (oe = null),
        (qn = !1),
        (Oa = wi(t, e)),
        (_s = !1),
        (ga = fe = io = vl = Pn = vt = 0),
        (ee = oi = null),
        (Mr = !1),
        (bn = Hm(t, e)),
        yo(),
        n
      );
    }
    function jp(t, e) {
      ((j = null),
        (B.H = Pu),
        e === wa || e === zo
          ? ((e = bd()), (nt = 3))
          : e === os
            ? ((e = bd()), (nt = 4))
            : (nt =
                e === Ts
                  ? 8
                  : e !== null &&
                      typeof e == "object" &&
                      typeof e.then == "function"
                    ? 6
                    : 1),
        (oe = e),
        Z === null && ((vt = 1), to(t, Ee(e, t.current))));
    }
    function Gp() {
      var t = Yt.current;
      return t === null
        ? !0
        : (K & 4194048) === K
          ? Vt === null
          : (K & 62914560) === K || (K & 536870912) !== 0
            ? t === Vt
            : !1;
    }
    function Lp() {
      var t = B.H;
      return ((B.H = Pu), t === null ? Pu : t);
    }
    function Vp() {
      var t = B.A;
      return ((B.A = wv), t);
    }
    function co() {
      ((vt = 4),
        qn || ((K & 4194048) !== K && Yt.current !== null) || (Oa = !0),
        ((Pn & 134217727) === 0 && (vl & 134217727) === 0) ||
          ut === null ||
          Bn(ut, K, fe, !1));
    }
    function Mc(t, e, n) {
      var l = $;
      $ |= 2;
      var a = Lp(),
        i = Vp();
      ((ut !== t || K !== e) && ((oo = null), ba(t, e)), (e = !1));
      var u = vt;
      t: do
        try {
          if (nt !== 0 && Z !== null) {
            var o = Z,
              f = oe;
            switch (nt) {
              case 8:
                (Ds(), (u = 6));
                break t;
              case 3:
              case 2:
              case 9:
              case 6:
                Yt.current === null && (e = !0);
                var h = nt;
                if (((nt = 0), (oe = null), ea(t, o, f, h), n && Oa)) {
                  u = 0;
                  break t;
                }
                break;
              default:
                ((h = nt), (nt = 0), (oe = null), ea(t, o, f, h));
            }
          }
          (Cv(), (u = vt));
          break;
        } catch (r) {
          jp(t, r);
        }
      while (!0);
      return (
        e && t.shellSuspendCounter++,
        (sn = Cl = null),
        ($ = l),
        (B.H = a),
        (B.A = i),
        Z === null && ((ut = null), (K = 0), yo()),
        u
      );
    }
    function Cv() {
      for (; Z !== null; ) Xp(Z);
    }
    function _v(t, e) {
      var n = $;
      $ |= 2;
      var l = Lp(),
        a = Vp();
      ut !== t || K !== e
        ? ((oo = null), (uo = de() + 500), ba(t, e))
        : (Oa = wi(t, e));
      t: do
        try {
          if (nt !== 0 && Z !== null) {
            e = Z;
            var i = oe;
            e: switch (nt) {
              case 1:
                ((nt = 0), (oe = null), ea(t, e, i, 1));
                break;
              case 2:
              case 9:
                if (vd(i)) {
                  ((nt = 0), (oe = null), kd(e));
                  break;
                }
                ((e = function () {
                  ((nt !== 2 && nt !== 9) || ut !== t || (nt = 7), Pe(t));
                }),
                  i.then(e, e));
                break t;
              case 3:
                nt = 7;
                break t;
              case 4:
                nt = 5;
                break t;
              case 7:
                vd(i)
                  ? ((nt = 0), (oe = null), kd(e))
                  : ((nt = 0), (oe = null), ea(t, e, i, 7));
                break;
              case 5:
                var u = null;
                switch (Z.tag) {
                  case 26:
                    u = Z.memoizedState;
                  case 5:
                  case 27:
                    var o = Z;
                    if (u ? p1(u) : o.stateNode.complete) {
                      ((nt = 0), (oe = null));
                      var f = o.sibling;
                      if (f !== null) Z = f;
                      else {
                        var h = o.return;
                        h !== null ? ((Z = h), Co(h)) : (Z = null);
                      }
                      break e;
                    }
                }
                ((nt = 0), (oe = null), ea(t, e, i, 5));
                break;
              case 6:
                ((nt = 0), (oe = null), ea(t, e, i, 6));
                break;
              case 8:
                (Ds(), (vt = 6));
                break t;
              default:
                throw Error(N(462));
            }
          }
          Dv();
          break;
        } catch (r) {
          jp(t, r);
        }
      while (!0);
      return (
        (sn = Cl = null),
        (B.H = l),
        (B.A = a),
        ($ = n),
        Z !== null ? 0 : ((ut = null), (K = 0), yo(), vt)
      );
    }
    function Dv() {
      for (; Z !== null && !$h(); ) Xp(Z);
    }
    function Xp(t) {
      var e = fp(t.alternate, t, bn);
      ((t.memoizedProps = t.pendingProps), e === null ? Co(t) : (Z = e));
    }
    function kd(t) {
      var e = t,
        n = e.alternate;
      switch (e.tag) {
        case 15:
        case 0:
          e = Ud(n, e, e.pendingProps, e.type, void 0, K);
          break;
        case 11:
          e = Ud(n, e, e.pendingProps, e.type.render, e.ref, K);
          break;
        case 5:
          hs(e);
          var l = e;
          l === _t &&
            (V
              ? (ku(l),
                l.tag === 5 && l.stateNode != null && (st = l.stateNode))
              : (ku(l), (V = !0)));
        default:
          (dp(n, e), (e = Z = m0(e, bn)), (e = fp(n, e, bn)));
      }
      ((t.memoizedProps = t.pendingProps), e === null ? Co(t) : (Z = e));
    }
    function ea(t, e, n, l) {
      ((sn = Cl = null), hs(e), (ua = null), (hi = 0));
      var a = e.return;
      try {
        if (yv(t, a, e, n, K)) {
          ((vt = 1), to(t, Ee(n, t.current)), (Z = null));
          return;
        }
      } catch (i) {
        if (a !== null) throw ((Z = a), i);
        ((vt = 1), to(t, Ee(n, t.current)), (Z = null));
        return;
      }
      e.flags & 32768
        ? (V || l === 1
            ? (t = !0)
            : Oa || (K & 536870912) !== 0
              ? (t = !1)
              : ((qn = t = !0),
                (l === 2 || l === 9 || l === 3 || l === 6) &&
                  ((l = Yt.current),
                  l !== null && l.tag === 13 && (l.flags |= 16384))),
          Qp(e, t))
        : Co(e);
    }
    function Co(t) {
      var e = t;
      do {
        if ((e.flags & 32768) !== 0) {
          Qp(e, qn);
          return;
        }
        t = e.return;
        var n = Tv(e.alternate, e, bn);
        if (n !== null) {
          Z = n;
          return;
        }
        if (((e = e.sibling), e !== null)) {
          Z = e;
          return;
        }
        Z = e = t;
      } while (e !== null);
      vt === 0 && (vt = 5);
    }
    function Qp(t, e) {
      do {
        var n = Ev(t.alternate, t);
        if (n !== null) {
          ((n.flags &= 32767), (Z = n));
          return;
        }
        if (
          ((n = t.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !e && ((t = t.sibling), t !== null))
        ) {
          Z = t;
          return;
        }
        Z = t = n;
      } while (t !== null);
      ((vt = 6), (Z = null));
    }
    function Kd(t, e, n, l, a, i, u, o, f, h, r, s) {
      t.cancelPendingCommit = null;
      do _o();
      while (pt !== 0);
      if (($ & 6) !== 0) throw Error(N(327));
      if (e !== null) {
        if (e === t.current) throw Error(N(177));
        (t === ut && ((Z = ut = null), (K = 0)),
          (Ml = e),
          (De = t),
          (Fe = n),
          (wr = a),
          (qp = l),
          Rv(t, e, n, u, o, f, s));
      }
    }
    function Rv(t, e, n, l, a, i, u) {
      var o = e.lanes | e.childLanes;
      if (
        ((Nr = o),
        (o |= es),
        ig(t, n, o, l, a, i),
        (sa = null),
        (n & 335544064) === n
          ? ((fa = ov(t)), (l = 10262))
          : ((fa = null), (l = 10256)),
        (e.subtreeFlags & l) !== 0 || (e.flags & l) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            jv(Lu, function () {
              return (_r(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (lo = !1),
        (l = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || l)
      ) {
        ((l = B.T), (B.T = null), (a = F.p), (F.p = 2), (i = $), ($ |= 4));
        try {
          Mv(t, e, n);
        } finally {
          (($ = i), (F.p = a), (B.T = l));
        }
      }
      ((pt = 1),
        lo
          ? (ra = lb(
              u,
              t.containerInfo,
              fa,
              Ar,
              Or,
              Hv,
              Cr,
              _r,
              Uv,
              null,
              null,
            ))
          : (Ar(), Or(), Cr()));
    }
    function Uv(t) {
      if (pt !== 0) {
        var e = De.onRecoverableError;
        e(t, { componentStack: null });
      }
    }
    function Hv() {
      pt === 3 && ((pt = 0), Op(Ml, De), (pt = 4));
    }
    function Ar() {
      if (pt === 1) {
        pt = 0;
        var t = De,
          e = Ml,
          n = Fe,
          l = (e.flags & 13878) !== 0;
        if ((e.subtreeFlags & 13878) !== 0 || l) {
          ((l = B.T), (B.T = null));
          var a = F.p;
          F.p = 2;
          var i = $;
          $ |= 4;
          try {
            (($a = ao = !1), wp(e, t, n), (n = Hr));
            var u = i0(t.containerInfo),
              o = n.focusedElem,
              f = n.selectionRange;
            if (
              u !== o &&
              o &&
              o.ownerDocument &&
              a0(o.ownerDocument.documentElement, o)
            ) {
              if (f !== null && ts(o)) {
                var h = f.start,
                  r = f.end;
                if ((r === void 0 && (r = h), "selectionStart" in o))
                  ((o.selectionStart = h),
                    (o.selectionEnd = Math.min(r, o.value.length)));
                else {
                  var s = o.ownerDocument || document,
                    m = (s && s.defaultView) || window;
                  if (m.getSelection) {
                    var g = m.getSelection(),
                      S = o.textContent.length,
                      T = Math.min(f.start, S),
                      C = f.end === void 0 ? T : Math.min(f.end, S);
                    !g.extend && T > C && ((u = C), (C = T), (T = u));
                    var v = rd(o, T),
                      c = rd(o, C);
                    if (
                      v &&
                      c &&
                      (g.rangeCount !== 1 ||
                        g.anchorNode !== v.node ||
                        g.anchorOffset !== v.offset ||
                        g.focusNode !== c.node ||
                        g.focusOffset !== c.offset)
                    ) {
                      var p = s.createRange();
                      (p.setStart(v.node, v.offset),
                        g.removeAllRanges(),
                        T > C
                          ? (g.addRange(p), g.extend(c.node, c.offset))
                          : (p.setEnd(c.node, c.offset), g.addRange(p)));
                    }
                  }
                }
              }
              for (s = [], g = o; (g = g.parentNode); )
                g.nodeType === 1 &&
                  s.push({ element: g, left: g.scrollLeft, top: g.scrollTop });
              for (
                typeof o.focus == "function" && o.focus(), o = 0;
                o < s.length;
                o++
              ) {
                var b = s[o];
                ((b.element.scrollLeft = b.left),
                  (b.element.scrollTop = b.top));
              }
            }
            ((Ta = !!Ur), (Hr = Ur = null));
          } finally {
            (($ = i), (F.p = a), (B.T = l));
          }
        }
        ((t.current = e), (pt = 2));
      }
    }
    function Or() {
      if (pt === 2) {
        pt = 0;
        var t = De,
          e = Ml,
          n = (e.flags & 8772) !== 0;
        if ((e.subtreeFlags & 8772) !== 0 || n) {
          ((n = B.T), (B.T = null));
          var l = F.p;
          F.p = 2;
          var a = $;
          $ |= 4;
          try {
            Sp(t, e.alternate, e);
          } finally {
            (($ = a), (F.p = l), (B.T = n));
          }
        }
        pt = 3;
      }
    }
    function Cr() {
      if (pt === 4 || pt === 3) {
        pt = 0;
        var t = ra;
        ((ra = null), Fh());
        var e = De,
          n = Ml,
          l = Fe,
          a = qp,
          i = (l & 335544064) === l ? 10262 : 10256;
        if (
          ((n.subtreeFlags & i) !== 0 || (n.flags & i) !== 0
            ? (pt = 5)
            : ((pt = 0), (Ml = De = null), Zp(e, e.pendingLanes)),
          (i = e.pendingLanes),
          i === 0 && (Zn = null),
          Jr(l),
          (n = n.stateNode),
          me && typeof me.onCommitFiberRoot == "function")
        )
          try {
            me.onCommitFiberRoot(
              Ni,
              n,
              void 0,
              (n.current.flags & 128) === 128,
            );
          } catch {}
        if (a !== null) {
          ((n = B.T), (i = F.p), (F.p = 2), (B.T = null));
          try {
            for (var u = e.onRecoverableError, o = 0; o < a.length; o++) {
              var f = a[o];
              u(f.value, { componentStack: f.stack });
            }
          } finally {
            ((B.T = n), (F.p = i));
          }
        }
        if (
          ((a = sa),
          (u = fa),
          (fa = null),
          a !== null && ((sa = null), u === null && (u = []), t !== null))
        )
          for (f = 0; f < a.length; f++)
            ((n = (0, a[f])(u)), n !== void 0 && t.finished.finally(n));
        ((Fe & 3) !== 0 && _o(),
          Pe(e),
          (i = e.pendingLanes),
          (l & 261930) !== 0 && (i & 42) !== 0
            ? e === Du
              ? ci++
              : ((ci = 0), (Du = e))
            : ((ci = 0), (Du = null)),
          Ui(0, !1));
      }
    }
    function Zp(t, e) {
      (t.pooledCacheLanes &= e) === 0 &&
        ((e = t.pooledCache), e != null && ((t.pooledCache = null), _i(e)));
    }
    function _o() {
      return (
        ra !== null && (ra.skipTransition(), (ra = null)),
        Ar(),
        Or(),
        Cr(),
        _r()
      );
    }
    function _r() {
      if (pt !== 5) return !1;
      var t = De,
        e = Nr;
      Nr = 0;
      var n = Jr(Fe),
        l = B.T,
        a = F.p;
      try {
        ((F.p = 32 > n ? 32 : n), (B.T = null), (n = wr), (wr = null));
        var i = De,
          u = Fe;
        if (((pt = 0), (Ml = De = null), (Fe = 0), ($ & 6) !== 0))
          throw Error(N(331));
        var o = $;
        if (
          (($ |= 4),
          Rp(i.current),
          Cp(i, i.current, u, n),
          ($ = o),
          Ui(0, !1),
          me && typeof me.onPostCommitFiberRoot == "function")
        )
          try {
            me.onPostCommitFiberRoot(Ni, i);
          } catch {}
        return !0;
      } finally {
        ((F.p = a), (B.T = l), Zp(t, e));
      }
    }
    function Jd(t, e, n) {
      ((e = Ee(n, e)),
        (e = sr(t.stateNode, e, 2)),
        (t = Vn(t, e, 2)),
        t !== null && (Ai(t, 2), Pe(t)));
    }
    function at(t, e, n) {
      if (t.tag === 3) Jd(t, t, n);
      else
        for (; e !== null; ) {
          if (e.tag === 3) {
            Jd(e, t, n);
            break;
          } else if (e.tag === 1) {
            var l = e.stateNode;
            if (
              typeof e.type.getDerivedStateFromError == "function" ||
              (typeof l.componentDidCatch == "function" &&
                (Zn === null || !Zn.has(l)))
            ) {
              ((t = Ee(n, t)),
                (n = up(2)),
                (l = Vn(e, n, 2)),
                l !== null && (op(n, l, e, t), Ai(l, 2), Pe(l)));
              break;
            }
          }
          e = e.return;
        }
    }
    function Nc(t, e, n) {
      var l = t.pingCache;
      if (l === null) {
        l = t.pingCache = new Av();
        var a = new Set();
        l.set(e, a);
      } else ((a = l.get(e)), a === void 0 && ((a = new Set()), l.set(e, a)));
      a.has(n) ||
        ((_s = !0), a.add(n), (t = qv.bind(null, t, e, n)), e.then(t, t));
    }
    function qv(t, e, n) {
      var l = t.pingCache;
      (l !== null && l.delete(e),
        (t.pingedLanes |= t.suspendedLanes & n),
        (t.warmLanes &= ~n),
        ut === t &&
          (K & n) === n &&
          ((vt === 4 ||
            (vt === 3 && (K & 62914560) === K && 300 > de() - Ao)) &&
          ($ & 2) === 0
            ? ba(t, 0)
            : (io |= n),
          ga === K && (ga = 0)),
        Pe(t));
    }
    function kp(t, e) {
      (e === 0 && (e = qm()), (t = Ol(t, e)), t !== null && (Ai(t, e), Pe(t)));
    }
    function Bv(t) {
      var e = t.memoizedState,
        n = 0;
      (e !== null && (n = e.retryLane), kp(t, n));
    }
    function Yv(t, e) {
      var n = 0;
      switch (t.tag) {
        case 31:
        case 13:
          var l = t.stateNode,
            a = t.memoizedState;
          a !== null && (n = a.retryLane);
          break;
        case 19:
          l = t.stateNode;
          break;
        case 22:
          l = t.stateNode._retryCache;
          break;
        default:
          throw Error(N(314));
      }
      (l !== null && l.delete(e), kp(t, n));
    }
    function jv(t, e) {
      return kr(t, e);
    }
    var ya = null,
      Xl = null,
      Dr = !1,
      ro = !1,
      wc = !1,
      Yn = 0;
    function Pe(t) {
      (t !== Xl &&
        t.next === null &&
        (Xl === null ? (ya = Xl = t) : (Xl = Xl.next = t)),
        (ro = !0),
        Dr || ((Dr = !0), Lv()));
    }
    function Ui(t, e) {
      if (!wc && ro) {
        wc = !0;
        do
          for (var n = !1, l = ya; l !== null; ) {
            if (!e)
              if (t !== 0) {
                var a = l.pendingLanes;
                if (a === 0) var i = 0;
                else {
                  var u = l.suspendedLanes,
                    o = l.pingedLanes;
                  ((i = (1 << (31 - pe(42 | t) + 1)) - 1),
                    (i &= a & ~(u & ~o)),
                    (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
                }
                i !== 0 && ((n = !0), $d(l, i));
              } else
                ((i = K),
                  (i = po(
                    l,
                    l === ut ? i : 0,
                    l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
                  )),
                  (i & 3) === 0 || wi(l, i) || ((n = !0), $d(l, i)));
            l = l.next;
          }
        while (n);
        wc = !1;
      }
    }
    function Gv() {
      Kp();
    }
    function Kp() {
      ro = Dr = !1;
      var t = 0;
      Yn !== 0 && Fv() && (t = Yn);
      for (var e = de(), n = null, l = ya; l !== null; ) {
        var a = l.next,
          i = Jp(l, e);
        (i === 0
          ? ((l.next = null),
            n === null ? (ya = a) : (n.next = a),
            a === null && (Xl = n))
          : ((n = l), (t !== 0 || (i & 3) !== 0) && (ro = !0)),
          (l = a));
      }
      ((pt !== 0 && pt !== 5) || Ui(t, !1), Yn !== 0 && (Yn = 0));
    }
    function Jp(t, e) {
      for (
        var n = t.suspendedLanes,
          l = t.pingedLanes,
          a = t.expirationTimes,
          i = t.pendingLanes & -62914561;
        0 < i;

      ) {
        var u = 31 - pe(i),
          o = 1 << u,
          f = a[u];
        (f === -1
          ? ((o & n) === 0 || (o & l) !== 0) && (a[u] = ag(o, e))
          : f <= e && (t.expiredLanes |= o),
          (i &= ~o));
      }
      if (
        ((e = ut),
        (n = K),
        (n = po(
          t,
          t === e ? n : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        (l = t.callbackNode),
        n === 0 ||
          (t === e && (nt === 2 || nt === 9)) ||
          t.cancelPendingCommit !== null)
      )
        return (
          l !== null && l !== null && ic(l),
          (t.callbackNode = null),
          (t.callbackPriority = 0)
        );
      if ((n & 3) === 0 || wi(t, n)) {
        if (((e = n & -n), e === t.callbackPriority)) return e;
        switch ((l !== null && ic(l), Jr(n))) {
          case 2:
          case 8:
            n = Rm;
            break;
          case 32:
            n = Lu;
            break;
          case 268435456:
            n = Um;
            break;
          default:
            n = Lu;
        }
        return (
          (l = $p.bind(null, t)),
          (n = kr(n, l)),
          (t.callbackPriority = e),
          (t.callbackNode = n),
          e
        );
      }
      return (
        l !== null && l !== null && ic(l),
        (t.callbackPriority = 2),
        (t.callbackNode = null),
        2
      );
    }
    function $p(t, e) {
      if (pt !== 0 && pt !== 5)
        return ((t.callbackNode = null), (t.callbackPriority = 0), null);
      var n = t.callbackNode;
      if (_o() && t.callbackNode !== n) return null;
      var l = K;
      return (
        (l = po(
          t,
          t === ut ? l : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        l === 0
          ? null
          : (Yp(t, l, e),
            Jp(t, de()),
            t.callbackNode != null && t.callbackNode === n
              ? $p.bind(null, t)
              : null)
      );
    }
    function $d(t, e) {
      if (_o()) return null;
      Yp(t, e, !0);
    }
    function Lv() {
      Iv(function () {
        ($ & 6) !== 0 ? kr(Dm, Gv) : Kp();
      });
    }
    function Rs() {
      if (Yn === 0) {
        var t = Sl;
        (t === 0 && ((t = Pi), (Pi <<= 1), (Pi & 261888) === 0 && (Pi = 256)),
          (Yn = t));
      }
      return Yn;
    }
    function Fd(t) {
      return t == null || typeof t == "symbol" || typeof t == "boolean"
        ? null
        : typeof t == "function"
          ? t
          : xu(t);
    }
    function Vv(t, e, n, l, a) {
      if (e === "submit" && n && n.stateNode === a) {
        var i = Fd((a[ue] || null).action),
          u = l.submitter;
        u &&
          ((e = (e = u[ue] || null)
            ? Fd(e.formAction)
            : u.getAttribute("formAction")),
          e !== null && ((i = e), (u = null)));
        var o = new go("action", "action", null, l, a);
        t.push({
          event: o,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (l.defaultPrevented) {
                  if (Yn !== 0) {
                    var f = new FormData(a, u);
                    cr(
                      n,
                      { pending: !0, data: f, method: a.method, action: i },
                      null,
                      f,
                    );
                  }
                } else
                  typeof i == "function" &&
                    (o.preventDefault(),
                    (f = new FormData(a, u)),
                    cr(
                      n,
                      { pending: !0, data: f, method: a.method, action: i },
                      i,
                      f,
                    ));
              },
              currentTarget: a,
            },
          ],
        });
      }
    }
    for (pu = 0; pu < Wc.length; pu++)
      ((hu = Wc[pu]),
        (Wd = hu.toLowerCase()),
        (Id = hu[0].toUpperCase() + hu.slice(1)),
        Re(Wd, "on" + Id));
    var hu, Wd, Id, pu;
    Re(o0, "onAnimationEnd");
    Re(c0, "onAnimationIteration");
    Re(r0, "onAnimationStart");
    Re("dblclick", "onDoubleClick");
    Re("focusin", "onFocus");
    Re("focusout", "onBlur");
    Re(Pg, "onTransitionRun");
    Re(tv, "onTransitionStart");
    Re(ev, "onTransitionCancel");
    Re(s0, "onTransitionEnd");
    ma("onMouseEnter", ["mouseout", "mouseover"]);
    ma("onMouseLeave", ["mouseout", "mouseover"]);
    ma("onPointerEnter", ["pointerout", "pointerover"]);
    ma("onPointerLeave", ["pointerout", "pointerover"]);
    wl(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    wl(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    wl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    wl(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    wl(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    wl(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var bi =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      Xv = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(bi),
      );
    function Fp(t, e) {
      e = (e & 4) !== 0;
      for (var n = 0; n < t.length; n++) {
        var l = t[n],
          a = l.event;
        l = l.listeners;
        t: {
          var i = void 0;
          if (e)
            for (var u = l.length - 1; 0 <= u; u--) {
              var o = l[u],
                f = o.instance,
                h = o.currentTarget;
              if (((o = o.listener), f !== i && a.isPropagationStopped()))
                break t;
              ((i = o), (a.currentTarget = h));
              try {
                i(a);
              } catch (r) {
                Xu(r);
              }
              ((a.currentTarget = null), (i = f));
            }
          else
            for (u = 0; u < l.length; u++) {
              if (
                ((o = l[u]),
                (f = o.instance),
                (h = o.currentTarget),
                (o = o.listener),
                f !== i && a.isPropagationStopped())
              )
                break t;
              ((i = o), (a.currentTarget = h));
              try {
                i(a);
              } catch (r) {
                Xu(r);
              }
              ((a.currentTarget = null), (i = f));
            }
        }
      }
    }
    function Q(t, e) {
      var n = e[kf];
      n === void 0 && (n = e[kf] = new Set());
      var l = t + "__bubble";
      n.has(l) || (Wp(e, t, 2, !1), n.add(l));
    }
    function Ac(t, e, n) {
      var l = 0;
      (e && (l |= 4), Wp(n, t, l, e));
    }
    var gu = "_reactListening" + Math.random().toString(36).slice(2);
    function Us(t) {
      if (!t[gu]) {
        ((t[gu] = !0),
          Vm.forEach(function (n) {
            n !== "selectionchange" &&
              (Xv.has(n) || Ac(n, !1, t), Ac(n, !0, t));
          }));
        var e = t.nodeType === 9 ? t : t.ownerDocument;
        e === null || e[gu] || ((e[gu] = !0), Ac("selectionchange", !1, e));
      }
    }
    function Wp(t, e, n, l) {
      switch (S1(e)) {
        case 2:
          var a = Hb;
          break;
        case 8:
          a = qb;
          break;
        default:
          a = Ls;
      }
      ((n = a.bind(null, e, n, t)),
        (a = void 0),
        !Kc ||
          (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
          (a = !0),
        l
          ? a !== void 0
            ? t.addEventListener(e, n, { capture: !0, passive: a })
            : t.addEventListener(e, n, !0)
          : a !== void 0
            ? t.addEventListener(e, n, { passive: a })
            : t.addEventListener(e, n, !1));
    }
    function Oc(t, e, n, l, a) {
      var i = l;
      if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
        t: for (;;) {
          if (l === null) return;
          var u = l.tag;
          if (u === 3 || u === 4) {
            var o = l.stateNode.containerInfo;
            if (o === a) break;
            if (u === 4)
              for (u = l.return; u !== null; ) {
                var f = u.tag;
                if ((f === 3 || f === 4) && u.stateNode.containerInfo === a)
                  return;
                u = u.return;
              }
            for (; o !== null; ) {
              if (((u = fl(o)), u === null)) return;
              if (((f = u.tag), f === 5 || f === 6 || f === 26 || f === 27)) {
                l = i = u;
                continue t;
              }
              o = o.parentNode;
            }
          }
          l = l.return;
        }
      Fm(function () {
        var h = i,
          r = Fr(n),
          s = [];
        t: {
          var m = f0.get(t);
          if (m !== void 0) {
            var g = go,
              S = t;
            switch (t) {
              case "keypress":
                if (zu(n) === 0) break t;
              case "keydown":
              case "keyup":
                g = Og;
                break;
              case "focusin":
                ((S = "focus"), (g = fc));
                break;
              case "focusout":
                ((S = "blur"), (g = fc));
                break;
              case "beforeblur":
              case "afterblur":
                g = fc;
                break;
              case "click":
                if (n.button === 2) break t;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                g = td;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                g = vg;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                g = Ug;
                break;
              case o0:
              case c0:
              case r0:
                g = xg;
                break;
              case s0:
                g = qg;
                break;
              case "scroll":
              case "scrollend":
                g = hg;
                break;
              case "wheel":
                g = Yg;
                break;
              case "copy":
              case "cut":
              case "paste":
                g = zg;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                g = nd;
                break;
              case "submit":
                g = Dg;
                break;
              case "toggle":
              case "beforetoggle":
                g = Gg;
            }
            var T = (e & 4) !== 0,
              C = !T && (t === "scroll" || t === "scrollend"),
              v = T ? (m !== null ? m + "Capture" : null) : m;
            T = [];
            for (var c = h, p; c !== null; ) {
              var b = c;
              if (
                ((p = b.stateNode),
                (b = b.tag),
                (b !== 5 && b !== 26 && b !== 27) ||
                  p === null ||
                  v === null ||
                  ((b = si(c, v)), b != null && T.push(yi(c, b, p))),
                C)
              )
                break;
              c = c.return;
            }
            0 < T.length &&
              ((m = new g(m, S, null, n, r)),
              s.push({ event: m, listeners: T }));
          }
        }
        if ((e & 7) === 0) {
          t: {
            if (
              ((g = t === "mouseover" || t === "pointerover"),
              (m = t === "mouseout" || t === "pointerout"),
              g &&
                n !== kc &&
                (S = n.relatedTarget || n.fromElement) &&
                (fl(S) || S[Ma]))
            )
              break t;
            (m || g) &&
              ((S =
                r.window === r
                  ? r
                  : (g = r.ownerDocument)
                    ? g.defaultView || g.parentWindow
                    : window),
              m
                ? ((g = n.relatedTarget || n.toElement),
                  (m = h),
                  (g = g ? fl(g) : null),
                  g !== null &&
                    ((C = Mi(g)),
                    (T = g.tag),
                    g !== C || (T !== 5 && T !== 27 && T !== 6)) &&
                    (g = null))
                : ((m = null), (g = h)),
              m !== g &&
                ((T = td),
                (b = "onMouseLeave"),
                (v = "onMouseEnter"),
                (c = "mouse"),
                (t === "pointerout" || t === "pointerover") &&
                  ((T = nd),
                  (b = "onPointerLeave"),
                  (v = "onPointerEnter"),
                  (c = "pointer")),
                (C = m == null ? S : Ka(m)),
                (p = g == null ? S : Ka(g)),
                (S = new T(b, c + "leave", m, n, r)),
                (S.target = C),
                (S.relatedTarget = p),
                (b = null),
                fl(r) === h &&
                  ((T = new T(v, c + "enter", g, n, r)),
                  (T.target = p),
                  (T.relatedTarget = C),
                  (b = T)),
                (C = b),
                (T = m && g ? Uc(m, g, Qv) : null),
                m !== null && Pd(s, S, m, T, !1),
                g !== null && C !== null && Pd(s, C, g, T, !0)));
          }
          t: {
            if (
              ((m = h ? Ka(h) : window),
              (g = m.nodeName && m.nodeName.toLowerCase()),
              g === "select" || (g === "input" && m.type === "file"))
            )
              var z = ud;
            else if (id(m))
              if (n0) z = Fg;
              else {
                z = Jg;
                var w = Kg;
              }
            else
              ((g = m.nodeName),
                !g ||
                g.toLowerCase() !== "input" ||
                (m.type !== "checkbox" && m.type !== "radio")
                  ? h && $r(h.elementType) && (z = ud)
                  : (z = $g));
            if (z && (z = z(t, h))) {
              e0(s, z, n, r);
              break t;
            }
            w && w(t, m, h);
          }
          switch (((w = h ? Ka(h) : window), t)) {
            case "focusin":
              (id(w) || w.contentEditable === "true") &&
                (($l = w), ($c = h), (Ia = null));
              break;
            case "focusout":
              Ia = $c = $l = null;
              break;
            case "mousedown":
              Fc = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((Fc = !1), sd(s, n, r));
              break;
            case "selectionchange":
              if (Ig) break;
            case "keydown":
            case "keyup":
              sd(s, n, r);
          }
          var O;
          if (Pr)
            t: {
              switch (t) {
                case "compositionstart":
                  var x = "onCompositionStart";
                  break t;
                case "compositionend":
                  x = "onCompositionEnd";
                  break t;
                case "compositionupdate":
                  x = "onCompositionUpdate";
                  break t;
              }
              x = void 0;
            }
          else
            Jl
              ? Pm(t, n) && (x = "onCompositionEnd")
              : t === "keydown" &&
                n.keyCode === 229 &&
                (x = "onCompositionStart");
          (x &&
            (Im &&
              n.locale !== "ko" &&
              (Jl || x !== "onCompositionStart"
                ? x === "onCompositionEnd" && Jl && (O = Wm())
                : ((Un = r),
                  (Wr = "value" in Un ? Un.value : Un.textContent),
                  (Jl = !0))),
            (w = so(h, x)),
            0 < w.length &&
              ((x = new ed(x, t, null, n, r)),
              s.push({ event: x, listeners: w }),
              O ? (x.data = O) : ((O = t0(n)), O !== null && (x.data = O)))),
            (O = Vg ? Xg(t, n) : Qg(t, n)) &&
              ((x = so(h, "onBeforeInput")),
              0 < x.length &&
                ((w = new ed("onBeforeInput", "beforeinput", null, n, r)),
                s.push({ event: w, listeners: x }),
                (w.data = O))),
            Vv(s, t, h, n, r));
        }
        Fp(s, e);
      });
    }
    function yi(t, e, n) {
      return { instance: t, listener: e, currentTarget: n };
    }
    function so(t, e) {
      for (var n = e + "Capture", l = []; t !== null; ) {
        var a = t,
          i = a.stateNode;
        if (
          ((a = a.tag),
          (a !== 5 && a !== 26 && a !== 27) ||
            i === null ||
            ((a = si(t, n)),
            a != null && l.unshift(yi(t, a, i)),
            (a = si(t, e)),
            a != null && l.push(yi(t, a, i))),
          t.tag === 3)
        )
          return l;
        t = t.return;
      }
      return [];
    }
    function Qv(t) {
      if (t === null) return null;
      do t = t.return;
      while (t && t.tag !== 5 && t.tag !== 27);
      return t || null;
    }
    function Pd(t, e, n, l, a) {
      for (var i = e._reactName, u = []; n !== null && n !== l; ) {
        var o = n,
          f = o.alternate,
          h = o.stateNode;
        if (((o = o.tag), f !== null && f === l)) break;
        ((o !== 5 && o !== 26 && o !== 27) ||
          h === null ||
          ((f = h),
          a
            ? ((h = si(n, i)), h != null && u.unshift(yi(n, h, f)))
            : a || ((h = si(n, i)), h != null && u.push(yi(n, h, f)))),
          (n = n.return));
      }
      u.length !== 0 && t.push({ event: e, listeners: u });
    }
    var Zv = /\r\n?/g,
      kv = /\u0000|\uFFFD/g;
    function tm(t) {
      return (typeof t == "string" ? t : "" + t)
        .replace(
          Zv,
          `
`,
        )
        .replace(kv, "");
    }
    function Ip(t, e) {
      return ((e = tm(e)), tm(t) === e);
    }
    function lt(t, e, n, l, a, i) {
      switch (n) {
        case "children":
          if (typeof l == "string")
            e === "body" || (e === "textarea" && l === "") || pa(t, l);
          else if (typeof l == "number" || typeof l == "bigint")
            e !== "body" && pa(t, "" + l);
          else return;
          break;
        case "className":
          nu(t, "class", l);
          break;
        case "tabIndex":
          nu(t, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          nu(t, n, l);
          break;
        case "style":
          $m(t, l, i);
          return;
        case "data":
          if (e !== "object") {
            nu(t, "data", l);
            break;
          }
        case "src":
        case "href":
          if (l === "" && (e !== "a" || n !== "href")) {
            t.removeAttribute(n);
            break;
          }
          if (
            l == null ||
            typeof l == "function" ||
            typeof l == "symbol" ||
            typeof l == "boolean"
          ) {
            t.removeAttribute(n);
            break;
          }
          ((l = xu(l)), t.setAttribute(n, l));
          break;
        case "action":
        case "formAction":
          if (typeof l == "function") {
            t.setAttribute(
              n,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof i == "function" &&
              (n === "formAction"
                ? (e !== "input" && lt(t, e, "name", a.name, a, null),
                  lt(t, e, "formEncType", a.formEncType, a, null),
                  lt(t, e, "formMethod", a.formMethod, a, null),
                  lt(t, e, "formTarget", a.formTarget, a, null))
                : (lt(t, e, "encType", a.encType, a, null),
                  lt(t, e, "method", a.method, a, null),
                  lt(t, e, "target", a.target, a, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            t.removeAttribute(n);
            break;
          }
          ((l = xu(l)), t.setAttribute(n, l));
          break;
        case "onClick":
          l != null && (t.onclick = ke);
          return;
        case "onScroll":
          l != null && Q("scroll", t);
          return;
        case "onScrollEnd":
          l != null && Q("scrollend", t);
          return;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(N(61));
            if (((n = l.__html), n != null)) {
              if (a.children != null) throw Error(N(60));
              i?.__html !== n && (t.innerHTML = n);
            }
          }
          break;
        case "multiple":
          t.multiple = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "muted":
          t.muted = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            l == null ||
            typeof l == "function" ||
            typeof l == "boolean" ||
            typeof l == "symbol"
          ) {
            t.removeAttribute("xlink:href");
            break;
          }
          ((n = xu(l)),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          l != null && typeof l != "function" && typeof l != "symbol"
            ? t.setAttribute(n, l)
            : t.removeAttribute(n);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          l && typeof l != "function" && typeof l != "symbol"
            ? t.setAttribute(n, "")
            : t.removeAttribute(n);
          break;
        case "capture":
        case "download":
          l === !0
            ? t.setAttribute(n, "")
            : l !== !1 &&
                l != null &&
                typeof l != "function" &&
                typeof l != "symbol"
              ? t.setAttribute(n, l)
              : t.removeAttribute(n);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          l != null &&
          typeof l != "function" &&
          typeof l != "symbol" &&
          !isNaN(l) &&
          1 <= l
            ? t.setAttribute(n, l)
            : t.removeAttribute(n);
          break;
        case "rowSpan":
        case "start":
          l == null ||
          typeof l == "function" ||
          typeof l == "symbol" ||
          isNaN(l)
            ? t.removeAttribute(n)
            : t.setAttribute(n, l);
          break;
        case "popover":
          (Q("beforetoggle", t), Q("toggle", t), yu(t, "popover", l));
          break;
        case "xlinkActuate":
          on(t, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
          break;
        case "xlinkArcrole":
          on(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
          break;
        case "xlinkRole":
          on(t, "http://www.w3.org/1999/xlink", "xlink:role", l);
          break;
        case "xlinkShow":
          on(t, "http://www.w3.org/1999/xlink", "xlink:show", l);
          break;
        case "xlinkTitle":
          on(t, "http://www.w3.org/1999/xlink", "xlink:title", l);
          break;
        case "xlinkType":
          on(t, "http://www.w3.org/1999/xlink", "xlink:type", l);
          break;
        case "xmlBase":
          on(t, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
          break;
        case "xmlLang":
          on(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
          break;
        case "xmlSpace":
          on(t, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
          break;
        case "is":
          yu(t, "is", l);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (
            !(2 < n.length) ||
            (n[0] !== "o" && n[0] !== "O") ||
            (n[1] !== "n" && n[1] !== "N")
          )
            ((n = mg.get(n) || n), yu(t, n, l));
          else return;
      }
      J = !0;
    }
    function Rr(t, e, n, l, a, i) {
      switch (n) {
        case "style":
          $m(t, l, i);
          return;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(N(61));
            if (((n = l.__html), n != null)) {
              if (a.children != null) throw Error(N(60));
              i?.__html !== n && (t.innerHTML = n);
            }
          }
          break;
        case "children":
          if (typeof l == "string") pa(t, l);
          else if (typeof l == "number" || typeof l == "bigint") pa(t, "" + l);
          else return;
          break;
        case "onScroll":
          l != null && Q("scroll", t);
          return;
        case "onScrollEnd":
          l != null && Q("scrollend", t);
          return;
        case "onClick":
          l != null && (t.onclick = ke);
          return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          return;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!Xm.hasOwnProperty(n))
            t: {
              if (
                n[0] === "o" &&
                n[1] === "n" &&
                ((a = n.endsWith("Capture")),
                (i = n.slice(2, a ? n.length - 7 : void 0)),
                (e = t[ue] || null),
                (e = e != null ? e[n] : null),
                typeof e == "function" && t.removeEventListener(i, e, a),
                typeof l == "function")
              ) {
                (typeof e != "function" &&
                  e !== null &&
                  (n in t
                    ? (t[n] = null)
                    : t.hasAttribute(n) && t.removeAttribute(n)),
                  t.addEventListener(i, l, a));
                break t;
              }
              ((J = !0),
                n in t
                  ? (t[n] = l)
                  : l === !0
                    ? t.setAttribute(n, "")
                    : yu(t, n, l));
            }
          return;
      }
      J = !0;
    }
    function Bt(t, e, n) {
      switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          (Q("error", t), Q("load", t));
          var l = !1,
            a = !1,
            i;
          for (i in n)
            if (n.hasOwnProperty(i)) {
              var u = n[i];
              if (u != null)
                switch (i) {
                  case "src":
                    l = !0;
                    break;
                  case "srcSet":
                    a = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(N(137, e));
                  default:
                    lt(t, e, i, u, n, null);
                }
            }
          (a && lt(t, e, "srcSet", n.srcSet, n, null),
            l && lt(t, e, "src", n.src, n, null));
          return;
        case "input":
          Q("invalid", t);
          var o = (i = u = a = null),
            f = null,
            h = null;
          for (l in n)
            if (n.hasOwnProperty(l)) {
              var r = n[l];
              if (r != null)
                switch (l) {
                  case "name":
                    a = r;
                    break;
                  case "type":
                    u = r;
                    break;
                  case "checked":
                    f = r;
                    break;
                  case "defaultChecked":
                    h = r;
                    break;
                  case "value":
                    i = r;
                    break;
                  case "defaultValue":
                    o = r;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (r != null) throw Error(N(137, e));
                    break;
                  default:
                    lt(t, e, l, r, n, null);
                }
            }
          km(t, i, o, f, h, u, a, !1);
          return;
        case "select":
          (Q("invalid", t), (l = u = i = null));
          for (a in n)
            if (n.hasOwnProperty(a) && ((o = n[a]), o != null))
              switch (a) {
                case "value":
                  i = o;
                  break;
                case "defaultValue":
                  u = o;
                  break;
                case "multiple":
                  l = o;
                default:
                  lt(t, e, a, o, n, null);
              }
          ((e = i),
            (n = u),
            (t.multiple = !!l),
            e != null ? la(t, !!l, e, !1) : n != null && la(t, !!l, n, !0));
          return;
        case "textarea":
          (Q("invalid", t), (i = a = l = null));
          for (u in n)
            if (n.hasOwnProperty(u) && ((o = n[u]), o != null))
              switch (u) {
                case "value":
                  l = o;
                  break;
                case "defaultValue":
                  a = o;
                  break;
                case "children":
                  i = o;
                  break;
                case "dangerouslySetInnerHTML":
                  if (o != null) throw Error(N(91));
                  break;
                default:
                  lt(t, e, u, o, n, null);
              }
          Jm(t, l, a, i);
          return;
        case "option":
          for (f in n)
            n.hasOwnProperty(f) &&
              ((l = n[f]), l != null) &&
              (f === "selected"
                ? (t.selected =
                    l && typeof l != "function" && typeof l != "symbol")
                : lt(t, e, f, l, n, null));
          return;
        case "dialog":
          (Q("beforetoggle", t), Q("toggle", t), Q("cancel", t), Q("close", t));
          break;
        case "iframe":
        case "object":
          Q("load", t);
          break;
        case "video":
        case "audio":
          for (l = 0; l < bi.length; l++) Q(bi[l], t);
          break;
        case "image":
          (Q("error", t), Q("load", t));
          break;
        case "details":
          Q("toggle", t);
          break;
        case "embed":
        case "source":
        case "link":
          (Q("error", t), Q("load", t));
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (h in n)
            if (n.hasOwnProperty(h) && ((l = n[h]), l != null))
              switch (h) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(N(137, e));
                default:
                  lt(t, e, h, l, n, null);
              }
          return;
        default:
          if ($r(e)) {
            for (r in n)
              n.hasOwnProperty(r) &&
                ((l = n[r]), l !== void 0 && Rr(t, e, r, l, n, void 0));
            return;
          }
      }
      for (o in n)
        n.hasOwnProperty(o) &&
          ((l = n[o]), l != null && lt(t, e, o, l, n, null));
    }
    var Kv = {};
    function Jv(t, e, n, l) {
      switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var a = null,
            i = null,
            u = null,
            o = null,
            f = null,
            h = null,
            r = null;
          for (g in n) {
            var s = n[g];
            if (n.hasOwnProperty(g) && s != null)
              switch (g) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  f = s;
                default:
                  l.hasOwnProperty(g) || lt(t, e, g, null, l, s);
              }
          }
          for (var m in l) {
            var g = l[m];
            if (((s = n[m]), l.hasOwnProperty(m) && (g != null || s != null)))
              switch (m) {
                case "type":
                  (g !== s && (J = !0), (i = g));
                  break;
                case "name":
                  (g !== s && (J = !0), (a = g));
                  break;
                case "checked":
                  (g !== s && (J = !0), (h = g));
                  break;
                case "defaultChecked":
                  (g !== s && (J = !0), (r = g));
                  break;
                case "value":
                  (g !== s && (J = !0), (u = g));
                  break;
                case "defaultValue":
                  (g !== s && (J = !0), (o = g));
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null) throw Error(N(137, e));
                  break;
                default:
                  g !== s && lt(t, e, m, g, l, s);
              }
          }
          Zc(t, u, o, f, h, r, i, a);
          return;
        case "select":
          g = u = o = m = null;
          for (i in n)
            if (((f = n[i]), n.hasOwnProperty(i) && f != null))
              switch (i) {
                case "value":
                  break;
                case "multiple":
                  g = f;
                default:
                  l.hasOwnProperty(i) || lt(t, e, i, null, l, f);
              }
          for (a in l)
            if (
              ((i = l[a]),
              (f = n[a]),
              l.hasOwnProperty(a) && (i != null || f != null))
            )
              switch (a) {
                case "value":
                  (i !== f && (J = !0), (m = i));
                  break;
                case "defaultValue":
                  (i !== f && (J = !0), (o = i));
                  break;
                case "multiple":
                  (i !== f && (J = !0), (u = i));
                default:
                  i !== f && lt(t, e, a, i, l, f);
              }
          ((e = o),
            (n = u),
            (l = g),
            m != null
              ? la(t, !!n, m, !1)
              : !!l != !!n &&
                (e != null ? la(t, !!n, e, !0) : la(t, !!n, n ? [] : "", !1)));
          return;
        case "textarea":
          g = m = null;
          for (o in n)
            if (
              ((a = n[o]),
              n.hasOwnProperty(o) && a != null && !l.hasOwnProperty(o))
            )
              switch (o) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  lt(t, e, o, null, l, a);
              }
          for (u in l)
            if (
              ((a = l[u]),
              (i = n[u]),
              l.hasOwnProperty(u) && (a != null || i != null))
            )
              switch (u) {
                case "value":
                  (a !== i && (J = !0), (m = a));
                  break;
                case "defaultValue":
                  (a !== i && (J = !0), (g = a));
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (a != null) throw Error(N(91));
                  break;
                default:
                  a !== i && lt(t, e, u, a, l, i);
              }
          Km(t, m, g);
          return;
        case "option":
          for (var S in n)
            ((m = n[S]),
              n.hasOwnProperty(S) &&
                m != null &&
                !l.hasOwnProperty(S) &&
                (S === "selected"
                  ? (t.selected = !1)
                  : lt(t, e, S, null, l, m)));
          for (f in l)
            ((m = l[f]),
              (g = n[f]),
              l.hasOwnProperty(f) &&
                m !== g &&
                (m != null || g != null) &&
                (f === "selected"
                  ? (m !== g && (J = !0),
                    (t.selected =
                      m && typeof m != "function" && typeof m != "symbol"))
                  : lt(t, e, f, m, l, g)));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var T in n)
            ((m = n[T]),
              n.hasOwnProperty(T) &&
                m != null &&
                !l.hasOwnProperty(T) &&
                lt(t, e, T, null, l, m));
          for (h in l)
            if (
              ((m = l[h]),
              (g = n[h]),
              l.hasOwnProperty(h) && m !== g && (m != null || g != null))
            )
              switch (h) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (m != null) throw Error(N(137, e));
                  break;
                default:
                  lt(t, e, h, m, l, g);
              }
          return;
        default:
          if ($r(e)) {
            for (var C in n)
              ((m = n[C]),
                n.hasOwnProperty(C) &&
                  m !== void 0 &&
                  !l.hasOwnProperty(C) &&
                  Rr(t, e, C, void 0, l, m));
            for (r in l)
              ((m = l[r]),
                (g = n[r]),
                !l.hasOwnProperty(r) ||
                  m === g ||
                  (m === void 0 && g === void 0) ||
                  Rr(t, e, r, m, l, g));
            return;
          }
      }
      for (var v in n)
        ((m = n[v]),
          n.hasOwnProperty(v) &&
            m != null &&
            !l.hasOwnProperty(v) &&
            lt(t, e, v, null, l, m));
      for (s in l)
        ((m = l[s]),
          (g = n[s]),
          !l.hasOwnProperty(s) ||
            m === g ||
            (m == null && g == null) ||
            lt(t, e, s, m, l, g));
    }
    function em(t) {
      switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function $v() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var t = 0, e = 0, n = performance.getEntriesByType("resource"), l = 0;
          l < n.length;
          l++
        ) {
          var a = n[l],
            i = a.transferSize,
            u = a.initiatorType,
            o = a.duration;
          if (i && o && em(u)) {
            for (u = 0, o = a.responseEnd, l += 1; l < n.length; l++) {
              var f = n[l],
                h = f.startTime;
              if (h > o) break;
              var r = f.transferSize,
                s = f.initiatorType;
              r &&
                em(s) &&
                ((f = f.responseEnd),
                (u += r * (f < o ? 1 : (o - h) / (f - h))));
            }
            if ((--l, (e += (8 * (i + u)) / (a.duration / 1e3)), t++, 10 < t))
              break;
          }
        }
        if (0 < t) return e / t / 1e6;
      }
      return navigator.connection &&
        ((t = navigator.connection.downlink), typeof t == "number")
        ? t
        : 5;
    }
    var Ur = null,
      Hr = null;
    function xi(t) {
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    function nm(t) {
      switch (t) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Pp(t, e) {
      if (t === 0)
        switch (e) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return t === 1 && e === "foreignObject" ? 0 : t;
    }
    function t1(t, e, n, l) {
      return (
        (n = xi(n).createElement(t)),
        (n[Rt] = l),
        (n[ue] = e),
        Bt(n, t, e),
        Ct(n),
        n
      );
    }
    function qr(t, e) {
      return (
        t === "textarea" ||
        t === "noscript" ||
        typeof e.children == "string" ||
        typeof e.children == "number" ||
        typeof e.children == "bigint" ||
        (typeof e.dangerouslySetInnerHTML == "object" &&
          e.dangerouslySetInnerHTML !== null &&
          e.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Cc = null;
    function Fv() {
      var t = window.event;
      return t && t.type === "popstate"
        ? t === Cc
          ? !1
          : ((Cc = t), !0)
        : ((Cc = null), !1);
    }
    var Hs = typeof setTimeout == "function" ? setTimeout : void 0,
      Wv = typeof clearTimeout == "function" ? clearTimeout : void 0,
      lm = typeof Promise == "function" ? Promise : void 0,
      am =
        typeof requestAnimationFrame == "function" ? requestAnimationFrame : Hs,
      Iv =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof lm < "u"
            ? function (t) {
                return lm.resolve(null).then(t).catch(Pv);
              }
            : Hs;
    function Pv(t) {
      setTimeout(function () {
        throw t;
      });
    }
    function el(t) {
      return t === "head";
    }
    function im(t, e) {
      var n = e,
        l = 0;
      do {
        var a = n.nextSibling;
        if ((t.removeChild(n), a && a.nodeType === 8))
          if (((n = a.data), n === "/$" || n === "/&")) {
            if (l === 0) {
              (t.removeChild(a), Ea(e));
              return;
            }
            l--;
          } else if (
            n === "$" ||
            n === "$?" ||
            n === "$~" ||
            n === "$!" ||
            n === "&"
          )
            l++;
          else if (n === "html") Dc(t.ownerDocument.documentElement);
          else if (n === "head") {
            ((n = t.ownerDocument.head), Dc(n));
            for (var i = n.firstChild; i; ) {
              var u = i.nextSibling,
                o = i.nodeName;
              (i[Oi] ||
                o === "SCRIPT" ||
                o === "STYLE" ||
                (o === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
                n.removeChild(i),
                (i = u));
            }
          } else n === "body" && Dc(t.ownerDocument.body);
        n = a;
      } while (n);
      Ea(e);
    }
    function um(t, e) {
      var n = t;
      t = 0;
      do {
        var l = n.nextSibling;
        if (
          (n.nodeType === 1
            ? e
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = "none"))
              : ((n.style.display = n._stashedDisplay || ""),
                n.getAttribute("style") === "" && n.removeAttribute("style"))
            : n.nodeType === 3 &&
              (e
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
                : (n.nodeValue = n._stashedText || "")),
          l && l.nodeType === 8)
        )
          if (((n = l.data), n === "/$")) {
            if (t === 0) break;
            t--;
          } else (n !== "$" && n !== "$?" && n !== "$~" && n !== "$!") || t++;
        n = l;
      } while (n);
    }
    function e1(t, e, n) {
      if (
        ((e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e),
        (t.style.viewTransitionName = e),
        n != null && (t.style.viewTransitionClass = n),
        (n = getComputedStyle(t)),
        n.display === "inline")
      ) {
        if (((e = t.getClientRects()), e.length === 1)) var l = 1;
        else
          for (var a = (l = 0); a < e.length; a++) {
            var i = e[a];
            0 < i.width && 0 < i.height && l++;
          }
        l === 1 &&
          ((t = t.style),
          (t.display = e.length === 1 ? "inline-block" : "block"),
          (t.marginTop = "-" + n.paddingTop),
          (t.marginBottom = "-" + n.paddingBottom));
      }
    }
    function n1(t, e) {
      ((t = t.style), (e = e.style));
      var n =
        e != null
          ? e.hasOwnProperty("viewTransitionName")
            ? e.viewTransitionName
            : e.hasOwnProperty("view-transition-name")
              ? e["view-transition-name"]
              : null
          : null;
      ((t.viewTransitionName =
        n == null || typeof n == "boolean" ? "" : ("" + n).trim()),
        (n =
          e != null
            ? e.hasOwnProperty("viewTransitionClass")
              ? e.viewTransitionClass
              : e.hasOwnProperty("view-transition-class")
                ? e["view-transition-class"]
                : null
            : null),
        (t.viewTransitionClass =
          n == null || typeof n == "boolean" ? "" : ("" + n).trim()),
        t.display === "inline-block" &&
          (e == null
            ? (t.display = t.margin = "")
            : ((n = e.display),
              (t.display = n == null || typeof n == "boolean" ? "" : n),
              (n = e.margin),
              n != null
                ? (t.margin = n)
                : ((n = e.hasOwnProperty("marginTop")
                    ? e.marginTop
                    : e["margin-top"]),
                  (t.marginTop = n == null || typeof n == "boolean" ? "" : n),
                  (e = e.hasOwnProperty("marginBottom")
                    ? e.marginBottom
                    : e["margin-bottom"]),
                  (t.marginBottom =
                    e == null || typeof e == "boolean" ? "" : e)))));
    }
    function l1(t, e, n) {
      return (
        (n = n.ownerDocument.defaultView),
        {
          rect: t,
          abs: e.position === "absolute" || e.position === "fixed",
          clip:
            e.clipPath !== "none" ||
            e.overflow !== "visible" ||
            e.filter !== "none" ||
            e.mask !== "none" ||
            e.mask !== "none" ||
            e.borderRadius !== "0px",
          view:
            0 <= t.bottom &&
            0 <= t.right &&
            t.top <= n.innerHeight &&
            t.left <= n.innerWidth,
        }
      );
    }
    function Br(t) {
      var e = t.getBoundingClientRect(),
        n = getComputedStyle(t);
      return l1(e, n, t);
    }
    function tb(t) {
      var e = t.getBoundingClientRect();
      e = new DOMRect(e.x + 2e4, e.y + 2e4, e.width, e.height);
      var n = getComputedStyle(t);
      return l1(e, n, t);
    }
    function eb(t) {
      return t.documentElement.clientHeight;
    }
    function nb(t) {
      (this.addEventListener("load", t), this.addEventListener("error", t));
    }
    function lb(t, e, n, l, a, i, u, o, f) {
      var h = e.nodeType === 9 ? e : e.ownerDocument;
      try {
        var r = h.startViewTransition({
          update: function () {
            var m = h.defaultView,
              g = m.navigation && m.navigation.transition,
              S = h.fonts.status;
            l();
            var T = [];
            if (
              (S === "loaded" &&
                (eb(h), h.fonts.status === "loading" && T.push(h.fonts.ready)),
              (S = T.length),
              t !== null)
            )
              for (var C = t.suspenseyImages, v = 0, c = 0; c < C.length; c++) {
                var p = C[c];
                if (!p.complete) {
                  var b = p.getBoundingClientRect();
                  if (
                    0 < b.bottom &&
                    0 < b.right &&
                    b.top < m.innerHeight &&
                    b.left < m.innerWidth
                  ) {
                    if (((v += h1(p)), v > Hu)) {
                      T.length = S;
                      break;
                    }
                    ((p = new Promise(nb.bind(p))), T.push(p));
                  }
                }
              }
            if (0 < T.length)
              return (
                (m = Promise.race([
                  Promise.all(T),
                  new Promise(function (z) {
                    return setTimeout(z, 500);
                  }),
                ]).then(a, a)),
                (g ? Promise.allSettled([g.finished, m]) : m).then(i, i)
              );
            if ((a(), g)) return g.finished.then(i, i);
            i();
          },
          types: n,
        });
        h.__reactViewTransition = r;
        var s = [];
        return (
          r.ready.then(
            function () {
              for (
                var m = h.documentElement.getAnimations({ subtree: !0 }), g = 0;
                g < m.length;
                g++
              ) {
                var S = m[g],
                  T = S.effect,
                  C = T.pseudoElement;
                if (C != null && C.startsWith("::view-transition")) {
                  (s.push(S), (S = T.getKeyframes()));
                  for (var v = (C = void 0), c = !0, p = 0; p < S.length; p++) {
                    var b = S[p],
                      z = b.width;
                    if (C === void 0) C = z;
                    else if (C !== z) {
                      c = !1;
                      break;
                    }
                    if (((z = b.height), v === void 0)) v = z;
                    else if (v !== z) {
                      c = !1;
                      break;
                    }
                    (delete b.width,
                      delete b.height,
                      b.transform === "none" && delete b.transform);
                  }
                  c &&
                    C !== void 0 &&
                    v !== void 0 &&
                    (T.setKeyframes(S),
                    (c = getComputedStyle(T.target, T.pseudoElement)),
                    c.width !== C || c.height !== v) &&
                    ((c = S[0]),
                    (c.width = C),
                    (c.height = v),
                    (c = S[S.length - 1]),
                    (c.width = C),
                    (c.height = v),
                    T.setKeyframes(S));
                }
              }
              u();
            },
            function (m) {
              h.__reactViewTransition === r && (h.__reactViewTransition = null);
              try {
                (typeof m == "object" &&
                  m !== null &&
                  m.name === "InvalidStateError" &&
                  (m.message ===
                    "View transition was skipped because document visibility state is hidden." ||
                    m.message ===
                      "Skipping view transition because document visibility state has become hidden." ||
                    m.message ===
                      "Skipping view transition because viewport size changed." ||
                    m.message ===
                      "Transition was aborted because of invalid state") &&
                  (m = null),
                  m !== null && f(m));
              } finally {
                (l(), a(), u());
              }
            },
          ),
          r.finished.finally(function () {
            for (var m = 0; m < s.length; m++) s[m].cancel();
            (h.__reactViewTransition === r && (h.__reactViewTransition = null),
              o());
          }),
          r
        );
      } catch {
        return (l(), a(), u(), null);
      }
    }
    function dl(t, e) {
      ((this._scope = document.documentElement),
        (this._selector = "::view-transition-" + t + "(" + e + ")"));
    }
    dl.prototype.animate = function (t, e) {
      return (
        (e = typeof e == "number" ? { duration: e } : ot({}, e)),
        (e.pseudoElement = this._selector),
        this._scope.animate(t, e)
      );
    };
    dl.prototype.getAnimations = function () {
      for (
        var t = this._scope,
          e = this._selector,
          n = t.getAnimations({ subtree: !0 }),
          l = [],
          a = 0;
        a < n.length;
        a++
      ) {
        var i = n[a].effect;
        i !== null && i.target === t && i.pseudoElement === e && l.push(n[a]);
      }
      return l;
    };
    dl.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    };
    function a1(t) {
      return {
        name: t,
        group: new dl("group", t),
        imagePair: new dl("image-pair", t),
        old: new dl("old", t),
        new: new dl("new", t),
      };
    }
    function ve(t) {
      ((this._fragmentFiber = t),
        (this._observers = this._eventListeners = null));
    }
    ve.prototype.addEventListener = function (t, e, n) {
      var l = null,
        a = null;
      if (
        !(
          n != null &&
          typeof n != "boolean" &&
          ((l = n.signal || null), l !== null && l.aborted)
        )
      ) {
        this._eventListeners === null && (this._eventListeners = []);
        var i = this._eventListeners;
        if (i1(i, t, e, n) === -1) {
          var u = this,
            o = e;
          (n != null &&
            typeof n != "boolean" &&
            n.once === !0 &&
            (o = function (f) {
              (u.removeEventListener(t, e, n),
                typeof e == "function" ? e.call(this, f) : e.handleEvent(f));
            }),
            l !== null &&
              ((a = u.removeEventListener.bind(u, t, e, n)),
              l.addEventListener("abort", a, { once: !0 }),
              (a = l.removeEventListener.bind(l, "abort", a))),
            (l = xa(n)),
            i.push({
              type: t,
              listener: e,
              optionsOrUseCapture: n,
              attachedListener: o,
              cleanup: a,
            }),
            ie(this._fragmentFiber.child, !1, ab, t, o, l));
        }
        this._eventListeners = i;
      }
    };
    function ab(t, e, n, l) {
      return (Nt(t).addEventListener(e, n, l), !1);
    }
    ve.prototype.removeEventListener = function (t, e, n) {
      var l = this._eventListeners;
      if (l !== null && ((e = i1(l, t, e, n)), e !== -1)) {
        var a = l[e];
        n = a.attachedListener;
        var i = a.cleanup;
        ((a = xa(a.optionsOrUseCapture)),
          ie(this._fragmentFiber.child, !1, ib, t, n, a),
          l.splice(e, 1),
          i !== null && i());
      }
    };
    function ib(t, e, n, l) {
      return (Nt(t).removeEventListener(e, n, l), !1);
    }
    function xa(t) {
      return t != null &&
        typeof t != "boolean" &&
        (t.once === !0 || t.signal instanceof AbortSignal)
        ? { capture: t.capture, passive: t.passive }
        : t;
    }
    function om(t) {
      return t == null
        ? "c=0"
        : typeof t == "boolean"
          ? "c=" + (t ? "1" : "0")
          : "c=" + (t.capture ? "1" : "0");
    }
    function i1(t, e, n, l) {
      if (t.length === 0) return -1;
      l = om(l);
      for (var a = 0; a < t.length; a++) {
        var i = t[a];
        if (i.type === e && i.listener === n && om(i.optionsOrUseCapture) === l)
          return a;
      }
      return -1;
    }
    ve.prototype.dispatchEvent = function (t) {
      var e = Nl(this._fragmentFiber);
      if (e === null) return !0;
      e = Nt(e);
      var n = this._eventListeners;
      if ((n !== null && 0 < n.length) || !t.bubbles) {
        var l =
          e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
        if (n)
          for (var a = 0; a < n.length; a++) {
            var i = n[a];
            l.addEventListener(
              i.type,
              i.attachedListener,
              xa(i.optionsOrUseCapture),
            );
          }
        if ((e.appendChild(l), (t = l.dispatchEvent(t)), n))
          for (a = 0; a < n.length; a++)
            ((i = n[a]),
              l.removeEventListener(
                i.type,
                i.attachedListener,
                xa(i.optionsOrUseCapture),
              ));
        return (e.removeChild(l), t);
      }
      return e.dispatchEvent(t);
    };
    ve.prototype.focus = function (t) {
      ie(this._fragmentFiber.child, !0, u1, t, void 0, void 0);
    };
    function u1(t, e) {
      return t.tag === 6 ? !1 : ((t = Nt(t)), vb(t, e));
    }
    ve.prototype.focusLast = function (t) {
      var e = [];
      ie(this._fragmentFiber.child, !0, qs, e, void 0, void 0);
      for (var n = e.length - 1; 0 <= n && !u1(e[n], t); n--);
    };
    function qs(t, e) {
      return (e.push(t), !1);
    }
    ve.prototype.blur = function () {
      var t = Nl(this._fragmentFiber);
      t !== null &&
        ((t = Nt(t)),
        (t = xi(t).activeElement),
        t !== null && ie(this._fragmentFiber.child, !1, ub, t, void 0, void 0));
    };
    function ub(t, e) {
      return t.tag === 6
        ? !1
        : ((t = Nt(t)), t === e || t.contains(e) ? (e.blur(), !0) : !1);
    }
    ve.prototype.observeUsing = function (t) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(t),
        ie(this._fragmentFiber.child, !1, ob, t, void 0, void 0));
    };
    function ob(t, e) {
      return (t.tag === 6 || ((t = Nt(t)), e.observe(t)), !1);
    }
    ve.prototype.unobserveUsing = function (t) {
      var e = this._observers;
      if (e !== null && e.has(t)) {
        (e.delete(t), ie(this._fragmentFiber.child, !1, cb, t, void 0, void 0));
        for (var n = (e = 0); n < _e.length; n++) {
          var l = _e[n];
          l.fragmentInstance === this && l.observer === t
            ? t.unobserve(l.instance)
            : (_e[e++] = l);
        }
        _e.length = e;
      }
    };
    function cb(t, e) {
      return (t.tag === 6 || ((t = Nt(t)), e.unobserve(t)), !1);
    }
    var _e = [],
      _c = !1;
    function rb(t, e, n) {
      (_e.push({ fragmentInstance: t, observer: e, instance: n }),
        _c ||
          ((_c = !0),
          bb(function () {
            _c = !1;
            var l = _e;
            _e = [];
            for (var a = 0; a < l.length; a++) {
              var i = l[a];
              i.observer.unobserve(i.instance);
            }
          })));
    }
    ve.prototype.getClientRects = function () {
      var t = [];
      return (ie(this._fragmentFiber.child, !1, sb, t, void 0, void 0), t);
    };
    function sb(t, e) {
      if (t.tag === 6) {
        t = t.stateNode;
        var n = t.ownerDocument.createRange();
        (n.selectNodeContents(t), e.push.apply(e, n.getClientRects()));
      } else ((t = Nt(t)), e.push.apply(e, t.getClientRects()));
      return !1;
    }
    ve.prototype.getRootNode = function (t) {
      var e = Nl(this._fragmentFiber);
      return e === null ? this : Nt(e).getRootNode(t);
    };
    ve.prototype.compareDocumentPosition = function (t) {
      var e = Nl(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var n = [];
      ie(this._fragmentFiber.child, !1, qs, n, void 0, void 0);
      var l = Nt(e);
      if (n.length === 0) {
        if (((n = l), Gf(this._fragmentFiber))) {
          t: {
            for (e = this._fragmentFiber.return; e !== null; ) {
              if (e.tag === 4) {
                e = e.stateNode.containerInfo;
                break t;
              }
              if (e.tag === 3 || e.tag === 5 || e.tag === 27) break;
              e = e.return;
            }
            e = null;
          }
          e != null && (n = e);
        }
        e = this._fragmentFiber;
        var a = (l = n.compareDocumentPosition(t));
        return (
          n === t
            ? (a = Node.DOCUMENT_POSITION_CONTAINS)
            : l & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((n = Am(e)[1]),
              n === null
                ? (a = Node.DOCUMENT_POSITION_PRECEDING)
                : ((t = Nt(n).compareDocumentPosition(t)),
                  (a =
                    t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((e = Nt(n[0])), (a = Nt(n[n.length - 1])));
      var i = Gf(this._fragmentFiber) ? e.parentElement : l;
      if (i == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((l = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (i =
          i.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var u = e.compareDocumentPosition(t),
        o = a.compareDocumentPosition(t),
        f =
          u & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          o & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (o =
          l &&
          i &&
          u & Node.DOCUMENT_POSITION_FOLLOWING &&
          o & Node.DOCUMENT_POSITION_PRECEDING),
        (e =
          (l && e === t) || (i && a === t) || f || o
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!l && e === t) || (!i && a === t)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : u),
        e & Node.DOCUMENT_POSITION_DISCONNECTED ||
        e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        fb(e, this._fragmentFiber, n[0], n[n.length - 1], t)
          ? e
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    };
    function fb(t, e, n, l, a) {
      var i = fl(a);
      if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((n = !!i))
          t: {
            for (; i !== null; ) {
              if (i.tag === 7 && (i === e || i.alternate === e)) {
                n = !0;
                break t;
              }
              i = i.return;
            }
            n = !1;
          }
        return n;
      }
      if (t & Node.DOCUMENT_POSITION_CONTAINS) {
        if (i === null)
          return (
            (i = a.ownerDocument),
            a === i || a === i.documentElement || a === i.body
          );
        t: {
          for (i = e, e = Nl(e); i !== null; ) {
            if (
              !(
                (i.tag !== 5 && i.tag !== 3 && i.tag !== 27) ||
                (i !== e && i.alternate !== e)
              )
            ) {
              i = !0;
              break t;
            }
            i = i.return;
          }
          i = !1;
        }
        return i;
      }
      return t & Node.DOCUMENT_POSITION_PRECEDING
        ? ((e = !!i) &&
            !(e = i === n) &&
            ((e = Uc(n, i, Lf)),
            e === null
              ? (e = !1)
              : (ie(e, !0, Lh, i, n), (i = Ql), (Ql = null), (e = i !== null))),
          e)
        : t & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((e = !!i) &&
              !(e = i === l) &&
              ((e = Uc(l, i, Lf)),
              e === null
                ? (e = !1)
                : (ie(e, !0, Vh, i, l),
                  (i = Ql),
                  (Rc = Ql = null),
                  (e = i !== null))),
            e)
          : !1;
    }
    function cm(t, e) {
      var n = t.ownerDocument.createRange();
      (n.selectNodeContents(t),
        (t = n.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + t.left,
          e
            ? window.scrollY + t.top
            : window.scrollY + t.bottom - window.innerHeight,
        ));
    }
    ve.prototype.scrollIntoView = function (t) {
      if (typeof t == "object") throw Error(N(566));
      var e = [];
      ie(this._fragmentFiber.child, !1, qs, e, void 0, void 0);
      var n = t !== !1;
      if (e.length === 0) {
        var l = Am(this._fragmentFiber);
        if (
          ((l = n ? l[1] || l[0] || Nl(this._fragmentFiber) : l[0] || l[1]),
          l === null)
        )
          return;
        if (l.tag === 6) {
          ((t = Nt(l)), cm(t, n));
          return;
        }
        if (((l = Nt(l)), l.nodeType !== 9)) {
          if (l.nodeType === 11) {
            ((n = "host" in l ? l.host : null),
              n !== null && n.scrollIntoView(t));
            return;
          }
          l.scrollIntoView(t);
        }
      }
      for (l = n ? e.length - 1 : 0; l !== (n ? -1 : e.length); ) {
        var a = e[l];
        (a.tag === 6 ? ((a = Nt(a)), cm(a, n)) : Nt(a).scrollIntoView(t),
          (l += n ? -1 : 1));
      }
    };
    function db(t, e) {
      return ((t = Nt(t)), o1(t, e), !1);
    }
    function o1(t, e) {
      (t.reactFragments == null && (t.reactFragments = new Set()),
        t.reactFragments.add(e));
    }
    function c1(t, e) {
      var n = e._eventListeners;
      if (n !== null)
        for (var l = 0; l < n.length; l++) {
          var a = n[l];
          t.addEventListener(
            a.type,
            a.attachedListener,
            xa(a.optionsOrUseCapture),
          );
        }
      t.nodeType !== 3 &&
        ((n = e._observers),
        n !== null &&
          n.forEach(function (i) {
            for (var u = 0, o = 0; o < _e.length; o++) {
              var f = _e[o];
              (f.fragmentInstance !== e ||
                f.observer !== i ||
                f.instance !== t) &&
                (_e[u++] = f);
            }
            ((_e.length = u), i.observe(t));
          }),
        o1(t, e));
    }
    function mb(t, e) {
      var n = e._eventListeners;
      if (n !== null)
        for (var l = 0; l < n.length; l++) {
          var a = n[l];
          t.removeEventListener(
            a.type,
            a.attachedListener,
            xa(a.optionsOrUseCapture),
          );
        }
      t.nodeType !== 3 &&
        ((n = e._observers),
        n !== null &&
          n.forEach(function (i) {
            typeof i.rootMargin == "string" ? rb(e, i, t) : i.unobserve(t);
          }),
        t.reactFragments != null && t.reactFragments.delete(e));
    }
    function Yr(t) {
      var e = t.firstChild;
      for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
        var n = e;
        switch (((e = e.nextSibling), n.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (Yr(n), ho(n));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (n.rel.toLowerCase() === "stylesheet") continue;
        }
        t.removeChild(n);
      }
    }
    function pb(t, e, n, l) {
      for (; t.nodeType === 1; ) {
        var a = n;
        if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
          if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
        } else if (l) {
          if (!t[Oi])
            switch (e) {
              case "meta":
                if (!t.hasAttribute("itemprop")) break;
                return t;
              case "link":
                if (
                  ((i = t.getAttribute("rel")),
                  i === "stylesheet" && t.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  i !== a.rel ||
                  t.getAttribute("href") !==
                    (a.href == null || a.href === "" ? null : a.href) ||
                  t.getAttribute("crossorigin") !==
                    (a.crossOrigin == null ? null : a.crossOrigin) ||
                  t.getAttribute("title") !== (a.title == null ? null : a.title)
                )
                  break;
                return t;
              case "style":
                if (t.hasAttribute("data-precedence")) break;
                return t;
              case "script":
                if (
                  ((i = t.getAttribute("src")),
                  (i !== (a.src == null ? null : a.src) ||
                    t.getAttribute("type") !==
                      (a.type == null ? null : a.type) ||
                    t.getAttribute("crossorigin") !==
                      (a.crossOrigin == null ? null : a.crossOrigin)) &&
                    i &&
                    t.hasAttribute("async") &&
                    !t.hasAttribute("itemprop"))
                )
                  break;
                return t;
              default:
                return t;
            }
        } else if (e === "input" && t.type === "hidden") {
          var i = a.name == null ? null : "" + a.name;
          if (a.type === "hidden" && t.getAttribute("name") === i) return t;
        } else return t;
        if (((t = Ne(t.nextSibling)), t === null)) break;
      }
      return null;
    }
    function hb(t, e, n) {
      if (e === "") return null;
      for (; t.nodeType !== 3; )
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !n) ||
          ((t = Ne(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function r1(t, e) {
      for (; t.nodeType !== 8; )
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !e) ||
          ((t = Ne(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function jr(t) {
      return t.data === "$?" || t.data === "$~";
    }
    function Bs(t) {
      return (
        t.data === "$!" ||
        (t.data === "$?" && t.ownerDocument.readyState !== "loading")
      );
    }
    function gb(t, e) {
      var n = t.ownerDocument;
      if (t.data === "$~") t._reactRetry = e;
      else if (t.data !== "$?" || n.readyState !== "loading") e();
      else {
        var l = function () {
          (e(), n.removeEventListener("DOMContentLoaded", l));
        };
        (n.addEventListener("DOMContentLoaded", l), (t._reactRetry = l));
      }
    }
    function Ne(t) {
      for (; t != null; t = t.nextSibling) {
        var e = t.nodeType;
        if (e === 1 || e === 3) break;
        if (e === 8) {
          if (
            ((e = t.data),
            e === "$" ||
              e === "$!" ||
              e === "$?" ||
              e === "$~" ||
              e === "&" ||
              e === "F!" ||
              e === "F")
          )
            break;
          if (e === "/$" || e === "/&") return null;
        }
      }
      return t;
    }
    var Gr = null;
    function rm(t) {
      t = t.nextSibling;
      for (var e = 0; t; ) {
        if (t.nodeType === 8) {
          var n = t.data;
          if (n === "/$" || n === "/&") {
            if (e === 0) return Ne(t.nextSibling);
            e--;
          } else
            (n !== "$" &&
              n !== "$!" &&
              n !== "$?" &&
              n !== "$~" &&
              n !== "&") ||
              e++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function sm(t) {
      t = t.previousSibling;
      for (var e = 0; t; ) {
        if (t.nodeType === 8) {
          var n = t.data;
          if (
            n === "$" ||
            n === "$!" ||
            n === "$?" ||
            n === "$~" ||
            n === "&"
          ) {
            if (e === 0) return t;
            e--;
          } else (n !== "/$" && n !== "/&") || e++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function vb(t, e) {
      function n() {
        l = !0;
      }
      if (t.ownerDocument.activeElement === t) return !0;
      var l = !1;
      try {
        (t.ownerDocument.addEventListener("focus", n, !0),
          (t.focus || HTMLElement.prototype.focus).call(t, e));
      } finally {
        t.ownerDocument.removeEventListener("focus", n, !0);
      }
      return l;
    }
    function bb(t) {
      am(function () {
        am(function (e) {
          return t(e);
        });
      });
    }
    function s1(t, e, n) {
      switch (((e = xi(n)), t)) {
        case "html":
          if (((t = e.documentElement), !t)) throw Error(N(452));
          return t;
        case "head":
          if (((t = e.head), !t)) throw Error(N(453));
          return t;
        case "body":
          if (((t = e.body), !t)) throw Error(N(454));
          return t;
        default:
          throw Error(N(451));
      }
    }
    function f1(t, e, n) {
      for (var l in n) {
        var a = n[l];
        n.hasOwnProperty(l) && a != null && lt(t, e, l, null, Kv, a);
      }
      (n.dangerouslySetInnerHTML != null && (t.textContent = ""),
        t.onclick === ke && (t.onclick = null),
        ho(t));
    }
    function Dc(t) {
      for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0]);
      ho(t);
    }
    var we = new Map(),
      fm = new Set();
    function Si(t) {
      if (typeof t.getRootNode == "function") {
        var e = t.getRootNode();
        if (e.nodeType === 9 || e.nodeType === 11) return e;
      }
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    var Sn = F.d;
    F.d = { f: yb, r: xb, D: Sb, C: zb, L: Tb, m: Eb, X: Nb, S: Mb, M: wb };
    function yb() {
      var t = Sn.f(),
        e = Oo();
      return t || e;
    }
    function xb(t) {
      var e = Na(t);
      e !== null && e.tag === 5 && e.type === "form" ? $0(e) : Sn.r(t);
    }
    var Ca = typeof document > "u" ? null : document;
    function d1(t, e, n) {
      var l = Ca;
      if (l && typeof e == "string" && e) {
        var a = Te(e);
        ((a = 'link[rel="' + t + '"][href="' + a + '"]'),
          typeof n == "string" && (a += '[crossorigin="' + n + '"]'),
          fm.has(a) ||
            (fm.add(a),
            (t = { rel: t, crossOrigin: n, href: e }),
            l.querySelector(a) === null &&
              ((e = l.createElement("link")),
              Bt(e, "link", t),
              Ct(e),
              l.head.appendChild(e))));
      }
    }
    function Sb(t) {
      (Sn.D(t), d1("dns-prefetch", t, null));
    }
    function zb(t, e) {
      (Sn.C(t, e), d1("preconnect", t, e));
    }
    function Tb(t, e, n) {
      Sn.L(t, e, n);
      var l = Ca;
      if (l && t && e) {
        var a = 'link[rel="preload"][as="' + Te(e) + '"]';
        e === "image" && n && n.imageSrcSet
          ? ((a += '[imagesrcset="' + Te(n.imageSrcSet) + '"]'),
            typeof n.imageSizes == "string" &&
              (a += '[imagesizes="' + Te(n.imageSizes) + '"]'))
          : (a += '[href="' + Te(t) + '"]');
        var i = a;
        switch (e) {
          case "style":
            i = Sa(t);
            break;
          case "script":
            i = _a(t);
        }
        if (
          !(
            we.has(i) ||
            ((t = ot(
              {
                rel: "preload",
                href: e === "image" && n && n.imageSrcSet ? void 0 : t,
                as: e,
              },
              n,
            )),
            we.set(i, t),
            l.querySelector(a) !== null ||
              (e === "style" && l.querySelector(Hi(i))) ||
              (e === "script" && l.querySelector(qi(i))))
          )
        ) {
          var u = l.createElement("link");
          (Bt(u, "link", t),
            e === "style" &&
              ((u[Vu] = !0),
              (u.onload = u.onerror =
                function () {
                  Lm(u);
                })),
            Ct(u),
            l.head.appendChild(u));
        }
      }
    }
    function Eb(t, e) {
      Sn.m(t, e);
      var n = Ca;
      if (n && t) {
        var l = e && typeof e.as == "string" ? e.as : "script",
          a =
            'link[rel="modulepreload"][as="' +
            Te(l) +
            '"][href="' +
            Te(t) +
            '"]',
          i = a;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            i = _a(t);
        }
        if (
          !we.has(i) &&
          ((t = ot({ rel: "modulepreload", href: t }, e)),
          we.set(i, t),
          n.querySelector(a) === null)
        ) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (n.querySelector(qi(i))) return;
          }
          ((l = n.createElement("link")),
            Bt(l, "link", t),
            Ct(l),
            n.head.appendChild(l));
        }
      }
    }
    function Mb(t, e, n) {
      Sn.S(t, e, n);
      var l = Ca;
      if (l && t) {
        var a = na(l).hoistableStyles,
          i = Sa(t);
        e = e || "default";
        var u = a.get(i);
        if (!u) {
          var o = { loading: 0, preload: null };
          if ((u = l.querySelector(Hi(i)))) o.loading = 5;
          else {
            ((t = ot({ rel: "stylesheet", href: t, "data-precedence": e }, n)),
              (n = we.get(i)) && Ys(t, n));
            var f = (u = l.createElement("link"));
            (Ct(f),
              Bt(f, "link", t),
              (f._p = new Promise(function (h, r) {
                ((f.onload = h), (f.onerror = r));
              })),
              f.addEventListener("load", function () {
                o.loading |= 1;
              }),
              f.addEventListener("error", function () {
                o.loading |= 2;
              }),
              (o.loading |= 4),
              Ru(u, e, l));
          }
          ((u = { type: "stylesheet", instance: u, count: 1, state: o }),
            a.set(i, u));
        }
      }
    }
    function Nb(t, e) {
      Sn.X(t, e);
      var n = Ca;
      if (n && t) {
        var l = na(n).hoistableScripts,
          a = _a(t),
          i = l.get(a);
        i ||
          ((i = n.querySelector(qi(a))),
          i ||
            ((t = ot({ src: t, async: !0 }, e)),
            (e = we.get(a)) && js(t, e),
            (i = n.createElement("script")),
            Ct(i),
            Bt(i, "link", t),
            n.head.appendChild(i)),
          (i = { type: "script", instance: i, count: 1, state: null }),
          l.set(a, i));
      }
    }
    function wb(t, e) {
      Sn.M(t, e);
      var n = Ca;
      if (n && t) {
        var l = na(n).hoistableScripts,
          a = _a(t),
          i = l.get(a);
        i ||
          ((i = n.querySelector(qi(a))),
          i ||
            ((t = ot({ src: t, async: !0, type: "module" }, e)),
            (e = we.get(a)) && js(t, e),
            (i = n.createElement("script")),
            Ct(i),
            Bt(i, "link", t),
            n.head.appendChild(i)),
          (i = { type: "script", instance: i, count: 1, state: null }),
          l.set(a, i));
      }
    }
    function dm(t, e, n, l) {
      var a = (a = jn.current) ? Si(a) : null;
      if (!a) throw Error(N(446));
      switch (t) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof n.precedence == "string" && typeof n.href == "string"
            ? ((n = Sa(n.href)),
              (e = na(a).hoistableStyles),
              (l = e.get(n)),
              l ||
                ((l = { type: "style", instance: null, count: 0, state: null }),
                e.set(n, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            n.rel === "stylesheet" &&
            typeof n.href == "string" &&
            typeof n.precedence == "string"
          ) {
            t = Sa(n.href);
            var i = na(a).hoistableStyles,
              u = i.get(t);
            if (
              (u ||
                ((a = a.ownerDocument || a),
                (u = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                i.set(t, u),
                (i = a.querySelector(Hi(t)))
                  ? i._p || ((u.instance = i), (u.state.loading = 5))
                  : ((i = we.get(t)),
                    i ||
                      ((i = {
                        rel: "preload",
                        as: "style",
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy,
                      }),
                      we.set(t, i)),
                    Ab(a, t, i, u.state))),
              e && l === null)
            )
              throw Error(N(528, ""));
            return u;
          }
          if (e && l !== null) throw Error(N(529, ""));
          return null;
        case "script":
          return (
            (e = n.async),
            (n = n.src),
            typeof n == "string" &&
            e &&
            typeof e != "function" &&
            typeof e != "symbol"
              ? ((n = _a(n)),
                (e = na(a).hoistableScripts),
                (l = e.get(n)),
                l ||
                  ((l = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  e.set(n, l)),
                l)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(N(444, t));
      }
    }
    function Sa(t) {
      return 'href="' + Te(t) + '"';
    }
    function Hi(t) {
      return 'link[rel="stylesheet"][' + t + "]";
    }
    function m1(t) {
      return ot({}, t, { "data-precedence": t.precedence, precedence: null });
    }
    function Ab(t, e, n, l) {
      if ((e = t.querySelector('link[rel="preload"][as="style"][' + e + "]"))) {
        if (e[Vu] !== !0) {
          l.loading = 1;
          return;
        }
      } else
        ((e = t.createElement("link")),
          (e[Vu] = !0),
          (e.onload = e.onerror = Lm.bind(null, e)),
          Bt(e, "link", n),
          Ct(e),
          t.head.appendChild(e));
      ((l.preload = e),
        e.addEventListener("load", function () {
          return (l.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (l.loading |= 2);
        }));
    }
    function _a(t) {
      return '[src="' + Te(t) + '"]';
    }
    function qi(t) {
      return "script[async]" + t;
    }
    function mm(t, e, n) {
      if ((e.count++, e.instance === null))
        switch (e.type) {
          case "style":
            var l = t.querySelector('style[data-href~="' + Te(n.href) + '"]');
            if (l) return ((e.instance = l), Ct(l), l);
            var a = ot({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (l = (t.ownerDocument || t).createElement("style")),
              Ct(l),
              Bt(l, "style", a),
              Ru(l, n.precedence, t),
              (e.instance = l)
            );
          case "stylesheet":
            a = Sa(n.href);
            var i = t.querySelector(Hi(a));
            if (i) return ((e.state.loading |= 4), (e.instance = i), Ct(i), i);
            ((l = m1(n)),
              (a = we.get(a)) && Ys(l, a),
              (i = (t.ownerDocument || t).createElement("link")),
              Ct(i));
            var u = i;
            return (
              (u._p = new Promise(function (o, f) {
                ((u.onload = o), (u.onerror = f));
              })),
              Bt(i, "link", l),
              (e.state.loading |= 4),
              Ru(i, n.precedence, t),
              (e.instance = i)
            );
          case "script":
            return (
              (i = _a(n.src)),
              (a = t.querySelector(qi(i)))
                ? ((e.instance = a), Ct(a), a)
                : ((l = n),
                  (a = we.get(i)) && ((l = ot({}, n)), js(l, a)),
                  (t = t.ownerDocument || t),
                  (a = t.createElement("script")),
                  Ct(a),
                  Bt(a, "link", l),
                  t.head.appendChild(a),
                  (e.instance = a))
            );
          case "void":
            return null;
          default:
            throw Error(N(443, e.type));
        }
      else
        e.type === "stylesheet" &&
          (e.state.loading & 4) === 0 &&
          ((l = e.instance), (e.state.loading |= 4), Ru(l, n.precedence, t));
      return e.instance;
    }
    function Ru(t, e, n) {
      for (
        var l = n.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          a = l.length ? l[l.length - 1] : null,
          i = a,
          u = 0;
        u < l.length;
        u++
      ) {
        var o = l[u];
        if (o.dataset.precedence === e) i = o;
        else if (i !== a) break;
      }
      i
        ? i.parentNode.insertBefore(t, i.nextSibling)
        : ((e = n.nodeType === 9 ? n.head : n),
          e.insertBefore(t, e.firstChild));
    }
    function Ys(t, e) {
      (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.title == null && (t.title = e.title));
    }
    function js(t, e) {
      (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.integrity == null && (t.integrity = e.integrity));
    }
    var Uu = null;
    function pm(t, e, n) {
      if (Uu === null) {
        var l = new Map(),
          a = (Uu = new Map());
        a.set(n, l);
      } else ((a = Uu), (l = a.get(n)), l || ((l = new Map()), a.set(n, l)));
      if (l.has(t)) return l;
      for (
        l.set(t, null), n = n.getElementsByTagName(t), a = 0;
        a < n.length;
        a++
      ) {
        var i = n[a];
        if (
          !(
            i[Oi] ||
            i[Rt] ||
            (t === "link" && i.getAttribute("rel") === "stylesheet")
          ) &&
          i.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var u = i.getAttribute(e) || "";
          u = t + u;
          var o = l.get(u);
          o ? o.push(i) : l.set(u, [i]);
        }
      }
      return l;
    }
    function Lr(t, e, n) {
      ((t = t.ownerDocument || t),
        t.head.insertBefore(
          n,
          e === "title" ? t.querySelector("head > title") : null,
        ));
    }
    function Ob(t, e, n) {
      if (n === 1 || e.itemProp != null) return !1;
      switch (t) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof e.precedence != "string" ||
            typeof e.href != "string" ||
            e.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof e.rel != "string" ||
            typeof e.href != "string" ||
            e.href === "" ||
            e.onLoad ||
            e.onError
          )
            break;
          return e.rel === "stylesheet"
            ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
            : !0;
        case "script":
          if (
            e.async &&
            typeof e.async != "function" &&
            typeof e.async != "symbol" &&
            !e.onLoad &&
            !e.onError &&
            e.src &&
            typeof e.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function hm(t, e) {
      return (
        t === "img" &&
        e.src != null &&
        e.src !== "" &&
        e.onLoad == null &&
        e.loading !== "lazy"
      );
    }
    function p1(t) {
      return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
    }
    function h1(t) {
      return (
        (t.width || 100) *
        (t.height || 100) *
        (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
        0.25
      );
    }
    function gm(t, e) {
      typeof e.decode == "function" &&
        (t.imgCount++,
        e.complete || ((t.imgBytes += h1(e)), t.suspenseyImages.push(e)),
        (t = Db.bind(t)),
        e.decode().then(t, t));
    }
    function Cb(t, e, n, l) {
      if (
        n.type === "stylesheet" &&
        (typeof l.media != "string" || matchMedia(l.media).matches !== !1) &&
        (n.state.loading & 4) === 0
      ) {
        if (n.instance === null) {
          var a = Sa(l.href),
            i = e.querySelector(Hi(a));
          if (i) {
            ((e = i._p),
              e !== null &&
                typeof e == "object" &&
                typeof e.then == "function" &&
                (t.count++, (t = zi.bind(t)), e.then(t, t)),
              (n.state.loading |= 4),
              (n.instance = i),
              Ct(i));
            return;
          }
          ((i = e.ownerDocument || e),
            (l = m1(l)),
            (a = we.get(a)) && Ys(l, a),
            (i = i.createElement("link")),
            Ct(i));
          var u = i;
          ((u._p = new Promise(function (o, f) {
            ((u.onload = o), (u.onerror = f));
          })),
            Bt(i, "link", l),
            (n.instance = i));
        }
        (t.stylesheets === null && (t.stylesheets = new Map()),
          t.stylesheets.set(n, e),
          (e = n.state.preload) &&
            (n.state.loading & 3) === 0 &&
            (t.count++,
            (n = zi.bind(t)),
            e.addEventListener("load", n),
            e.addEventListener("error", n)));
      }
    }
    var Hu = 0;
    function _b(t, e) {
      return (
        t.stylesheets && t.count === 0 && qu(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount
          ? function (n) {
              var l = setTimeout(function () {
                if ((t.stylesheets && qu(t, t.stylesheets), t.unsuspend)) {
                  var i = t.unsuspend;
                  ((t.unsuspend = null), i());
                }
              }, 6e4 + e);
              0 < t.imgBytes && Hu === 0 && (Hu = 62500 * $v());
              var a = setTimeout(
                function () {
                  if (
                    ((t.waitingForImages = !1),
                    t.count === 0 &&
                      (t.stylesheets && qu(t, t.stylesheets), t.unsuspend))
                  ) {
                    var i = t.unsuspend;
                    ((t.unsuspend = null), i());
                  }
                },
                (t.imgBytes > Hu ? 50 : 800) + e,
              );
              return (
                (t.unsuspend = n),
                function () {
                  ((t.unsuspend = null), clearTimeout(l), clearTimeout(a));
                }
              );
            }
          : null
      );
    }
    function g1(t) {
      if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
        if (t.stylesheets) qu(t, t.stylesheets);
        else if (t.unsuspend) {
          var e = t.unsuspend;
          ((t.unsuspend = null), e());
        }
      }
    }
    function zi() {
      (this.count--, g1(this));
    }
    function Db() {
      (this.imgCount--, g1(this));
    }
    var fo = null;
    function qu(t, e) {
      ((t.stylesheets = null),
        t.unsuspend !== null &&
          (t.count++,
          (fo = new Map()),
          e.forEach(Rb, t),
          (fo = null),
          zi.call(t)));
    }
    function Rb(t, e) {
      if (!(e.state.loading & 4)) {
        var n = fo.get(t);
        if (n) var l = n.get(null);
        else {
          ((n = new Map()), fo.set(t, n));
          for (
            var a = t.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              i = 0;
            i < a.length;
            i++
          ) {
            var u = a[i];
            (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") &&
              (n.set(u.dataset.precedence, u), (l = u));
          }
          l && n.set(null, l);
        }
        ((a = e.instance),
          (u = a.getAttribute("data-precedence")),
          (i = n.get(u) || l),
          i === l && n.set(null, a),
          n.set(u, a),
          this.count++,
          (l = zi.bind(this)),
          a.addEventListener("load", l),
          a.addEventListener("error", l),
          i
            ? i.parentNode.insertBefore(a, i.nextSibling)
            : ((t = t.nodeType === 9 ? t.head : t),
              t.insertBefore(a, t.firstChild)),
          (e.state.loading |= 4));
      }
    }
    var za = {
      $$typeof: Ze,
      Provider: null,
      Consumer: null,
      _currentValue: ml,
      _currentValue2: ml,
      _threadCount: 0,
    };
    function Ub(t, e, n, l, a, i, u, o, f) {
      ((this.tag = 1),
        (this.containerInfo = t),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = uc(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = uc(0)),
        (this.hiddenUpdates = uc(null)),
        (this.identifierPrefix = l),
        (this.onUncaughtError = a),
        (this.onCaughtError = i),
        (this.onRecoverableError = u),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = f),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map()));
    }
    function v1(t, e, n, l, a, i, u, o, f, h, r, s) {
      return (
        (t = new Ub(t, e, n, u, f, h, r, s, o)),
        (e = 1),
        i === !0 && (e |= 24),
        (i = le(3, null, null, e)),
        (t.current = i),
        (i.stateNode = t),
        (e = is()),
        e.refCount++,
        (t.pooledCache = e),
        e.refCount++,
        (i.memoizedState = { element: l, isDehydrated: n, cache: e }),
        cs(i),
        t
      );
    }
    function b1(t) {
      return t ? ((t = Il), t) : Il;
    }
    function y1(t, e, n, l, a, i) {
      ((a = b1(a)),
        l.context === null ? (l.context = a) : (l.pendingContext = a),
        (l = Ln(e)),
        (l.payload = { element: n }),
        (i = i === void 0 ? null : i),
        i !== null && (l.callback = i),
        (n = Vn(t, l, e)),
        n !== null && (ae(n, t, e), ti(n, t, e)));
    }
    function vm(t, e) {
      if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
        var n = t.retryLane;
        t.retryLane = n !== 0 && n < e ? n : e;
      }
    }
    function Gs(t, e) {
      (vm(t, e), (t = t.alternate) && vm(t, e));
    }
    function x1(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = Ol(t, 67108864);
        (e !== null && ae(e, t, 67108864), Gs(t, 67108864));
      }
    }
    function bm(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = he();
        e = Kr(e);
        var n = Ol(t, e);
        (n !== null && ae(n, t, e), Gs(t, e));
      }
    }
    var Ta = !0;
    function Hb(t, e, n, l) {
      var a = B.T;
      B.T = null;
      var i = F.p;
      try {
        ((F.p = 2), Ls(t, e, n, l));
      } finally {
        ((F.p = i), (B.T = a));
      }
    }
    function qb(t, e, n, l) {
      var a = B.T;
      B.T = null;
      var i = F.p;
      try {
        ((F.p = 8), Ls(t, e, n, l));
      } finally {
        ((F.p = i), (B.T = a));
      }
    }
    function Ls(t, e, n, l) {
      if (Ta) {
        var a = Vr(l);
        if (a === null) (Oc(t, e, l, mo, n), ym(t, l));
        else if (Yb(a, t, e, n, l)) l.stopPropagation();
        else if ((ym(t, l), e & 4 && -1 < Bb.indexOf(t))) {
          for (; a !== null; ) {
            var i = Na(a);
            if (i !== null)
              switch (i.tag) {
                case 3:
                  if (
                    ((i = i.stateNode), i.current.memoizedState.isDehydrated)
                  ) {
                    var u = cl(i.pendingLanes);
                    if (u !== 0) {
                      var o = i;
                      for (o.pendingLanes |= 2, o.entangledLanes |= 2; u; ) {
                        var f = 1 << (31 - pe(u));
                        ((o.entanglements[1] |= f), (u &= ~f));
                      }
                      (Pe(i), ($ & 6) === 0 && ((uo = de() + 500), Ui(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((o = Ol(i, 2)), o !== null && ae(o, i, 2), Oo(), Gs(i, 2));
              }
            if (((i = Vr(l)), i === null && Oc(t, e, l, mo, n), i === a)) break;
            a = i;
          }
          a !== null && l.stopPropagation();
        } else Oc(t, e, l, null, n);
      }
    }
    function Vr(t) {
      return ((t = Fr(t)), Vs(t));
    }
    var mo = null;
    function Vs(t) {
      if (((mo = null), (t = fl(t)), t !== null)) {
        var e = Mi(t);
        if (e === null) t = null;
        else {
          var n = e.tag;
          if (n === 13) {
            if (((t = Mm(e)), t !== null)) return t;
            t = null;
          } else if (n === 31) {
            if (((t = Nm(e)), t !== null)) return t;
            t = null;
          } else if (n === 3) {
            if (e.stateNode.current.memoizedState.isDehydrated)
              return e.tag === 3 ? e.stateNode.containerInfo : null;
            t = null;
          } else e !== t && (t = null);
        }
      }
      return ((mo = t), null);
    }
    function S1(t) {
      switch (t) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (Wh()) {
            case Dm:
              return 2;
            case Rm:
              return 8;
            case Lu:
            case Ih:
              return 32;
            case Um:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Xr = !1,
      kn = null,
      Kn = null,
      Jn = null,
      Ti = new Map(),
      Ei = new Map(),
      Dn = [],
      Bb =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function ym(t, e) {
      switch (t) {
        case "focusin":
        case "focusout":
          kn = null;
          break;
        case "dragenter":
        case "dragleave":
          Kn = null;
          break;
        case "mouseover":
        case "mouseout":
          Jn = null;
          break;
        case "pointerover":
        case "pointerout":
          Ti.delete(e.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Ei.delete(e.pointerId);
      }
    }
    function Xa(t, e, n, l, a, i) {
      return t === null || t.nativeEvent !== i
        ? ((t = {
            blockedOn: e,
            domEventName: n,
            eventSystemFlags: l,
            nativeEvent: i,
            targetContainers: [a],
          }),
          e !== null && ((e = Na(e)), e !== null && x1(e)),
          t)
        : ((t.eventSystemFlags |= l),
          (e = t.targetContainers),
          a !== null && e.indexOf(a) === -1 && e.push(a),
          t);
    }
    function Yb(t, e, n, l, a) {
      switch (e) {
        case "focusin":
          return ((kn = Xa(kn, t, e, n, l, a)), !0);
        case "dragenter":
          return ((Kn = Xa(Kn, t, e, n, l, a)), !0);
        case "mouseover":
          return ((Jn = Xa(Jn, t, e, n, l, a)), !0);
        case "pointerover":
          var i = a.pointerId;
          return (Ti.set(i, Xa(Ti.get(i) || null, t, e, n, l, a)), !0);
        case "gotpointercapture":
          return (
            (i = a.pointerId),
            Ei.set(i, Xa(Ei.get(i) || null, t, e, n, l, a)),
            !0
          );
      }
      return !1;
    }
    function z1(t) {
      var e = fl(t.target);
      if (e !== null) {
        var n = Mi(e);
        if (n !== null) {
          if (((e = n.tag), e === 13)) {
            if (((e = Mm(n)), e !== null)) {
              ((t.blockedOn = e),
                Zf(t.priority, function () {
                  bm(n);
                }));
              return;
            }
          } else if (e === 31) {
            if (((e = Nm(n)), e !== null)) {
              ((t.blockedOn = e),
                Zf(t.priority, function () {
                  bm(n);
                }));
              return;
            }
          } else if (
            e === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      t.blockedOn = null;
    }
    function Bu(t) {
      if (t.blockedOn !== null) return !1;
      for (var e = t.targetContainers; 0 < e.length; ) {
        var n = Vr(t.nativeEvent);
        if (n === null) {
          n = t.nativeEvent;
          var l = new n.constructor(n.type, n);
          ((kc = l), n.target.dispatchEvent(l), (kc = null));
        } else return ((e = Na(n)), e !== null && x1(e), (t.blockedOn = n), !1);
        e.shift();
      }
      return !0;
    }
    function xm(t, e, n) {
      Bu(t) && n.delete(e);
    }
    function jb() {
      ((Xr = !1),
        kn !== null && Bu(kn) && (kn = null),
        Kn !== null && Bu(Kn) && (Kn = null),
        Jn !== null && Bu(Jn) && (Jn = null),
        Ti.forEach(xm),
        Ei.forEach(xm));
    }
    function vu(t, e) {
      t.blockedOn === e &&
        ((t.blockedOn = null),
        Xr ||
          ((Xr = !0),
          wt.unstable_scheduleCallback(wt.unstable_NormalPriority, jb)));
    }
    var bu = null;
    function Sm(t) {
      bu !== t &&
        ((bu = t),
        wt.unstable_scheduleCallback(wt.unstable_NormalPriority, function () {
          bu === t && (bu = null);
          for (var e = 0; e < t.length; e += 3) {
            var n = t[e],
              l = t[e + 1],
              a = t[e + 2];
            if (typeof l != "function") {
              if (Vs(l || n) === null) continue;
              break;
            }
            var i = Na(n);
            i !== null &&
              (t.splice(e, 3),
              (e -= 3),
              cr(
                i,
                { pending: !0, data: a, method: n.method, action: l },
                l,
                a,
              ));
          }
        }));
    }
    function Ea(t) {
      function e(f) {
        return vu(f, t);
      }
      (kn !== null && vu(kn, t),
        Kn !== null && vu(Kn, t),
        Jn !== null && vu(Jn, t),
        Ti.forEach(e),
        Ei.forEach(e));
      for (var n = 0; n < Dn.length; n++) {
        var l = Dn[n];
        l.blockedOn === t && (l.blockedOn = null);
      }
      for (; 0 < Dn.length && ((n = Dn[0]), n.blockedOn === null); )
        (z1(n), n.blockedOn === null && Dn.shift());
      if (((n = (t.ownerDocument || t).$$reactFormReplay), n != null))
        for (l = 0; l < n.length; l += 3) {
          var a = n[l],
            i = n[l + 1],
            u = a[ue] || null;
          if (typeof i == "function") u || Sm(n);
          else if (u) {
            var o = null;
            if (i && i.hasAttribute("formAction")) {
              if (((a = i), (u = i[ue] || null))) o = u.formAction;
              else if (Vs(a) !== null) continue;
            } else o = u.action;
            (typeof o == "function"
              ? (n[l + 1] = o)
              : (n.splice(l, 3), (l -= 3)),
              Sm(n));
          }
        }
    }
    function T1() {
      function t(i) {
        i.canIntercept &&
          i.info === "react-transition" &&
          i.intercept({
            handler: function () {
              return new Promise(function (u) {
                return (a = u);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function e() {
        (a !== null && (a(), (a = null)), l || setTimeout(n, 20));
      }
      function n() {
        if (!l && !navigation.transition) {
          var i = navigation.currentEntry;
          i &&
            i.url != null &&
            navigation.navigate(i.url, {
              state: i.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var l = !1,
          a = null;
        return (
          navigation.addEventListener("navigate", t),
          navigation.addEventListener("navigatesuccess", e),
          navigation.addEventListener("navigateerror", e),
          setTimeout(n, 100),
          function () {
            ((l = !0),
              navigation.removeEventListener("navigate", t),
              navigation.removeEventListener("navigatesuccess", e),
              navigation.removeEventListener("navigateerror", e),
              a !== null && (a(), (a = null)));
          }
        );
      }
    }
    function Xs(t) {
      this._internalRoot = t;
    }
    Do.prototype.render = Xs.prototype.render = function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(N(409));
      var n = e.current,
        l = he();
      y1(n, l, t, e, null, null);
    };
    Do.prototype.unmount = Xs.prototype.unmount = function () {
      var t = this._internalRoot;
      if (t !== null) {
        this._internalRoot = null;
        var e = t.containerInfo;
        (y1(t.current, 2, null, t, null, null), Oo(), (e[Ma] = null));
      }
    };
    function Do(t) {
      this._internalRoot = t;
    }
    Do.prototype.unstable_scheduleHydration = function (t) {
      if (t) {
        var e = Gm();
        t = { blockedOn: null, target: t, priority: e };
        for (var n = 0; n < Dn.length && e !== 0 && e < Dn[n].priority; n++);
        (Dn.splice(n, 0, t), n === 0 && z1(t));
      }
    };
    var zm = Tm.version;
    if (zm !== "19.3.1") throw Error(N(527, zm, "19.3.1"));
    F.findDOMNode = function (t) {
      var e = t._reactInternals;
      if (e === void 0)
        throw typeof t.render == "function"
          ? Error(N(188))
          : ((t = Object.keys(t).join(",")), Error(N(268, t)));
      return (
        (t = Gh(e)),
        (t = t !== null ? wm(t) : null),
        (t = t === null ? null : t.stateNode),
        t
      );
    };
    var Gb = {
      bundleType: 0,
      version: "19.3.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: B,
      reconcilerVersion: "19.3.1",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((Qa = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Qa.isDisabled && Qa.supportsFiber)
    )
      try {
        ((Ni = Qa.inject(Gb)), (me = Qa));
      } catch {}
    var Qa;
    Ro.createRoot = function (t, e) {
      if (!Em(t)) throw Error(N(299));
      var n = !1,
        l = "",
        a = lp,
        i = ap,
        u = ip;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (n = !0),
          e.identifierPrefix !== void 0 && (l = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (a = e.onUncaughtError),
          e.onCaughtError !== void 0 && (i = e.onCaughtError),
          e.onRecoverableError !== void 0 && (u = e.onRecoverableError)),
        (e = v1(t, 1, !1, null, null, n, l, null, a, i, u, T1)),
        (t[Ma] = e.current),
        Us(t),
        new Xs(e)
      );
    };
    Ro.hydrateRoot = function (t, e, n) {
      if (!Em(t)) throw Error(N(299));
      var l = !1,
        a = "",
        i = lp,
        u = ap,
        o = ip,
        f = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (i = n.onUncaughtError),
          n.onCaughtError !== void 0 && (u = n.onCaughtError),
          n.onRecoverableError !== void 0 && (o = n.onRecoverableError),
          n.formState !== void 0 && (f = n.formState)),
        (e = v1(t, 1, !0, e, n ?? null, l, a, f, i, u, o, T1)),
        (e.context = b1(null)),
        (n = e.current),
        (l = he()),
        (l = Kr(l)),
        (a = Ln(l)),
        (a.callback = null),
        Vn(n, a, l),
        (n = l),
        (e.current.lanes = n),
        Ai(e, n),
        Pe(e),
        (t[Ma] = e.current),
        Us(t),
        new Do(e)
      );
    };
    Ro.version = "19.3.1";
  });
  var w1 = Ye((iy, N1) => {
    "use strict";
    function M1() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(M1);
        } catch (t) {
          console.error(t);
        }
    }
    (M1(), (N1.exports = E1()));
  });
  var q1 = Ye((Uo) => {
    "use strict";
    /**
     * @license React
     * react-jsx-runtime.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Qb = Symbol.for("react.transitional.element"),
      Zb = Symbol.for("react.fragment");
    function H1(t, e, n) {
      var l = null;
      if (
        (n !== void 0 && (l = "" + n),
        e.key !== void 0 && (l = "" + e.key),
        "key" in e)
      ) {
        n = {};
        for (var a in e) a !== "key" && (n[a] = e[a]);
      } else n = e;
      return (
        (e = n.ref),
        {
          $$typeof: Qb,
          type: t,
          key: l,
          ref: e !== void 0 ? e : null,
          props: n,
        }
      );
    }
    Uo.Fragment = Zb;
    Uo.jsx = H1;
    Uo.jsxs = H1;
  });
  var He = Ye((yy, B1) => {
    "use strict";
    B1.exports = q1();
  });
  var th = Pt(Hl(), 1),
    eh = Pt(w1(), 1);
  var tt = Pt(Hl(), 1);
  var _l = (t) => t.width * t.depth * t.height,
    tn = (t) => JSON.parse(JSON.stringify(t)),
    R = (t) => t.floor ?? 0,
    Xt = (t) => (t === 0 ? "RDC" : t > 0 ? `R+${t}` : `S${Math.abs(t)}`),
    nl = (t) => ["vertical", "roof", "lightwell"].includes(t.kind);
  function A1(t) {
    let e = t.building.rooms.filter(
      (n) => /^((west)|(east))-[012]$/.test(n.id) && n.role === "room",
    );
    for (let n of e) {
      let l = n.id.startsWith("east-"),
        a = R(n),
        i = l ? "B" : "A",
        u = (b) => n.x + (l ? 6 - b : b),
        o = n.y,
        f = [
          { key: "bed", name: `Chambre ${i}`, x: 2.8, y: 0, w: 3.2, d: 4 },
          { key: "kitchen", name: `Cuisine ${i}`, x: 0, y: 0, w: 2.8, d: 4 },
          { key: "living", name: `Séjour ${i}`, x: 0, y: 4, w: 4, d: 4 },
          { key: "hall", name: `Entrée ${i}`, x: 4, y: 4, w: 2, d: 2 },
          { key: "bath", name: `Salle d’eau ${i}`, x: 4, y: 6, w: 2, d: 2 },
        ],
        h = (b) => (b === "bed" ? n.id : `${n.id}-${b}`),
        r = f.map((b) => ({
          id: h(b.key),
          name: b.name,
          x: u(l ? b.x + b.w : b.x),
          y: o + b.y,
          width: b.w,
          depth: b.d,
          height: n.height,
          floor: a,
          elevation: n.elevation,
          role: "room",
        }));
      t.building.rooms.splice(t.building.rooms.indexOf(n), 1, ...r);
      let s = (b, z, w, O, x) => {
          let A = `partition-${n.id}-${b}`;
          return (
            t.building.walls.push({
              id: A,
              floor: a,
              start: { x: u(z), y: o + w },
              end: { x: u(O), y: o + x },
            }),
            A
          );
        },
        m = s("transverse", 0, 4, 6, 4);
      s("bed-kitchen", 2.8, 0, 2.8, 4);
      let g = s("living-hall", 4, 4, 4, 8),
        S = s("hall-bath", 4, 6, 6, 6),
        T = (b, z, w, O, x, A, E, _, U = 1, q = 0.9) => {
          let X = {
            id: `inside-${n.id}-${b}`,
            name: `Porte ${b === "bed" ? "chambre" : b === "kitchen" ? "cuisine" : b === "bath" ? "salle d’eau" : "séjour"} ${i} · ${a === 0 ? "RDC" : `R+${a}`}`,
            kind: "door",
            wallId: z,
            floor: a,
            center: { x: u(w), y: o + O },
            a: h(x),
            b: h(A),
            normal: { x: l ? -E : E, y: _ },
            width: q,
            height: 2.1,
            sill: 0,
            fraction: U,
            leakageArea: 0,
          };
          t.building.openings.push(X);
        };
      (T("living", g, 4, 5, "living", "hall", 1, 0),
        T("kitchen", m, 1.4, 4, "kitchen", "living", 0, 1),
        T("bed", m, 5, 4, "bed", "hall", 0, 1),
        T("bath", S, 5, 6, "hall", "bath", 0, 1, 0, 0.8));
      let C = t.building.openings.find(
        (b) => b.id === `${l ? "door-b" : "door-a"}-${a}`,
      );
      C.a === n.id ? (C.a = h("hall")) : (C.b = h("hall"));
      let v = t.building.openings.find(
        (b) => b.id === `${l ? "window-b" : "window-a"}-${a}`,
      );
      ((v.center.x = r[0].x + r[0].width / 2), (v.width = 1.6));
      let c = r.find((b) => b.id === h("kitchen"));
      t.building.openings.push({
        ...v,
        id: `window-kitchen-${n.id}`,
        name: `Fenêtre cuisine ${i} · ${a === 0 ? "RDC" : `R+${a}`}`,
        a: h("kitchen"),
        center: { x: c.x + c.width / 2, y: o },
        width: 1.2,
      });
      let p = r.find((b) => b.id === h("living"));
      t.building.openings.push({
        ...v,
        id: `window-living-${n.id}`,
        name: `Fenêtre séjour ${i} · ${a === 0 ? "RDC" : `R+${a}`}`,
        wallId: `wall-${l ? "east" : "west"}-${a}`,
        a: h("living"),
        center: { x: l ? 19 : 4, y: p.y + p.depth / 2 },
        normal: { x: l ? 1 : -1, y: 0 },
        width: 1.6,
      });
    }
  }
  function Bi() {
    return {
      version: 1,
      name: "Appartement · foyer dans la chambre",
      building: {
        name: "Appartement de plain-pied",
        rooms: [
          {
            id: "living",
            name: "Séjour",
            x: 4,
            y: 2,
            width: 6,
            depth: 4,
            height: 2.6,
          },
          {
            id: "kitchen",
            name: "Cuisine",
            x: 4,
            y: 6,
            width: 6,
            depth: 4,
            height: 2.6,
          },
          {
            id: "hall",
            name: "Couloir",
            x: 10,
            y: 2,
            width: 2,
            depth: 8,
            height: 2.6,
          },
          {
            id: "bedroom",
            name: "Chambre 1",
            x: 12,
            y: 2,
            width: 6,
            depth: 4,
            height: 2.6,
          },
          {
            id: "bedroom2",
            name: "Chambre 2",
            x: 12,
            y: 6,
            width: 3.6,
            depth: 4,
            height: 2.6,
          },
          {
            id: "bath",
            name: "Salle d’eau",
            x: 15.6,
            y: 6,
            width: 2.4,
            depth: 4,
            height: 2.6,
          },
        ],
        walls: [
          { id: "north", start: { x: 4, y: 2 }, end: { x: 18, y: 2 } },
          { id: "east", start: { x: 18, y: 2 }, end: { x: 18, y: 10 } },
          { id: "south", start: { x: 4, y: 10 }, end: { x: 18, y: 10 } },
          { id: "west", start: { x: 4, y: 2 }, end: { x: 4, y: 10 } },
          { id: "left-hall", start: { x: 10, y: 2 }, end: { x: 10, y: 10 } },
          { id: "right-hall", start: { x: 12, y: 2 }, end: { x: 12, y: 10 } },
          { id: "left-divider", start: { x: 4, y: 6 }, end: { x: 10, y: 6 } },
          { id: "right-divider", start: { x: 12, y: 6 }, end: { x: 18, y: 6 } },
          {
            id: "bath-divider",
            start: { x: 15.6, y: 6 },
            end: { x: 15.6, y: 10 },
          },
        ],
        openings: [
          {
            id: "entry",
            name: "Porte d’entrée",
            kind: "door",
            wallId: "south",
            center: { x: 11, y: 10 },
            width: 1.1,
            height: 2.1,
            sill: 0,
            a: null,
            b: "hall",
            normal: { x: 0, y: -1 },
            fraction: 1,
            leakageArea: 0,
          },
          {
            id: "d-living",
            name: "Porte du séjour",
            kind: "door",
            wallId: "left-hall",
            center: { x: 10, y: 4.6 },
            width: 0.9,
            height: 2.1,
            sill: 0,
            a: "hall",
            b: "living",
            normal: { x: -1, y: 0 },
            fraction: 1,
            leakageArea: 0,
          },
          {
            id: "d-kitchen",
            name: "Porte de la cuisine",
            kind: "door",
            wallId: "left-hall",
            center: { x: 10, y: 8 },
            width: 0.9,
            height: 2.1,
            sill: 0,
            a: "hall",
            b: "kitchen",
            normal: { x: -1, y: 0 },
            fraction: 1,
            leakageArea: 0,
          },
          {
            id: "d-bedroom",
            name: "Porte de la chambre 1",
            kind: "door",
            wallId: "right-hall",
            center: { x: 12, y: 4.6 },
            width: 0.9,
            height: 2.1,
            sill: 0,
            a: "hall",
            b: "bedroom",
            normal: { x: 1, y: 0 },
            fraction: 1,
            leakageArea: 0,
          },
          {
            id: "d-bedroom2",
            name: "Porte de la chambre 2",
            kind: "door",
            wallId: "right-hall",
            center: { x: 12, y: 8 },
            width: 0.9,
            height: 2.1,
            sill: 0,
            a: "hall",
            b: "bedroom2",
            normal: { x: 1, y: 0 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "d-bath",
            name: "Porte de la salle d’eau",
            kind: "door",
            wallId: "bath-divider",
            center: { x: 15.6, y: 8 },
            width: 0.8,
            height: 2.1,
            sill: 0,
            a: "bedroom2",
            b: "bath",
            normal: { x: 1, y: 0 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "w-living",
            name: "Fenêtre du séjour",
            kind: "window",
            wallId: "north",
            center: { x: 6.7, y: 2 },
            width: 1.8,
            height: 1.2,
            sill: 0.9,
            a: "living",
            b: null,
            normal: { x: 0, y: -1 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "w-kitchen",
            name: "Fenêtre de la cuisine",
            kind: "window",
            wallId: "west",
            center: { x: 4, y: 8 },
            width: 1.5,
            height: 1.2,
            sill: 0.9,
            a: "kitchen",
            b: null,
            normal: { x: -1, y: 0 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "w-bedroom",
            name: "Fenêtre de la chambre 1",
            kind: "window",
            wallId: "north",
            center: { x: 15, y: 2 },
            width: 1.8,
            height: 1.2,
            sill: 0.9,
            a: "bedroom",
            b: null,
            normal: { x: 0, y: -1 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "w-bedroom2",
            name: "Fenêtre de la chambre 2",
            kind: "window",
            wallId: "south",
            center: { x: 13.8, y: 10 },
            width: 1.3,
            height: 1.2,
            sill: 0.9,
            a: "bedroom2",
            b: null,
            normal: { x: 0, y: 1 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "w-bath",
            name: "Fenêtre de la salle d’eau",
            kind: "window",
            wallId: "east",
            center: { x: 18, y: 8 },
            width: 0.8,
            height: 0.8,
            sill: 1.2,
            a: "bath",
            b: null,
            normal: { x: 1, y: 0 },
            fraction: 0,
            leakageArea: 0,
          },
        ],
      },
      fires: [
        {
          id: "fire-1",
          roomId: "bedroom",
          position: { x: 15.6, y: 3.5 },
          powerKW: 800,
          smokeGPS: 0.45,
          delay: 0,
          active: !0,
        },
      ],
      fans: [
        {
          id: "fan-1",
          position: { x: 11, y: 11.7 },
          angle: 270,
          nominalM3H: 18e3,
          speed: 0.8,
          cone: 40,
          pressurePa: 80,
          active: !0,
        },
      ],
      environment: { temperatureC: 20, windMPS: 0, windAngle: 0 },
    };
  }
  var O1 = {
    name: "ecasmoke-ventilation",
    private: !0,
    version: "0.4.1",
    type: "module",
    description: "Prototype pédagogique local de ventilation opérationnelle",
    scripts: {
      dev: "vite --host 127.0.0.1",
      check: "tsc --noEmit",
      test: "vitest run",
      "test:watch": "vitest",
      "test:offline": "node scripts/offline-test.mjs",
      build: "npm run check && node scripts/build.mjs",
      "desktop:dev": "tauri dev",
      "desktop:build": "tauri build",
      "desktop:info": "tauri info",
    },
    dependencies: { react: "19.3.1", "react-dom": "19.3.1" },
    devDependencies: {
      "@tauri-apps/cli": "2.12.5",
      "@types/node": "26.6.6",
      "@types/react": "19.3.0",
      "@types/react-dom": "19.3.0",
      esbuild: "0.28.2",
      "playwright-core": "1.65.1",
      typescript: "7.0.2",
      vite: "8.3.8",
      vitest: "5.1.0",
    },
  };
  var en = O1.version,
    Dl = [
      { id: "batfan", name: "BATFAN 2/3 Li+", nominalM3H: 24e3 },
      { id: "mt236", name: "MT236", nominalM3H: 43e3 },
      { id: "rve", name: "RVE", nominalM3H: 85e3 },
      { id: "rvt", name: "RVT", nominalM3H: 418e3 },
    ];
  function _1(t, e) {
    let n = new Set(
        [
          ...t.fires,
          ...t.fans,
          ...t.building.rooms,
          ...t.building.walls,
          ...t.building.openings,
        ].map((a) => a.id),
      ),
      l = 1;
    for (; n.has(`${e}-${l}`); ) l++;
    return `${e}-${l}`;
  }
  var Da = (t, e, n, l = "batfan") => {
      let a = Dl.find((i) => i.id === l) ?? Dl[0];
      return {
        id: _1(t, "fan"),
        position: e,
        floor: n,
        model: a.id,
        nominalM3H: a.nominalM3H,
        angle: 270,
        speed: 0.8,
        cone: 40,
        pressurePa: 80,
        active: !0,
      };
    },
    D1 = (t, e, n, l) => ({
      id: _1(t, "fire"),
      position: e,
      roomId: n,
      floor: l,
      powerKW: 800,
      smokeGPS: 0.45,
      delay: 0,
      active: !0,
    }),
    C1 = {
      batfan: {
        diameter: 0.5,
        accessory: "I63.20.025",
        source: "LEADER · catalogue ventilation 09/2020, p. 38–39",
        note: "BATFAN 2 et 3 Li+, variante confirmée par l’utilisateur.",
      },
      mt236: {
        diameter: 0.43,
        accessory: "I60.20.152",
        source: "LEADER · ZCL03.265.FR.9, p. 57",
        note: "Adaptateur I60.20.149 indiqué dans la fiche accessoires.",
      },
    },
    Qs = (t) =>
      typeof t.model == "string" && Object.hasOwn(C1, t.model)
        ? C1[t.model]
        : void 0,
    nn = (t) => Qs(t)?.diameter;
  function zn(t) {
    if (t.duct) {
      let e = nn(t);
      e === void 0 ? delete t.duct.diameter : (t.duct.diameter = e);
    }
  }
  var R1 = (t, e, n) => ({
    version: 1,
    name: t,
    difficulty: e,
    objective: n,
    building: { name: t, rooms: [], walls: [], openings: [] },
    fans: [],
    fires: [],
    environment: { temperatureC: 20, windMPS: 0, windAngle: 0 },
  });
  function Ue(t, e, n, l, a, i, u) {
    t.building.walls.push({
      id: `wall-${e}-${n}`,
      floor: n,
      start: { x: l, y: a },
      end: { x: i, y: u },
    });
  }
  function ln(t, e, n, l, a, i, u, o, f, h, r, s, m = 1) {
    let g = {
      id: `${e}-${l}`,
      name: `${n} · ${Xt(l)}`,
      floor: l,
      wallId: `wall-${a}-${l}`,
      center: { x: i, y: u },
      a: o,
      b: f,
      normal: { x: h, y: r },
      fraction: s,
      width: m,
      height: 2.1,
      sill: 0,
      leakageArea: 0,
      kind: "door",
    };
    return (t.building.openings.push(g), g);
  }
  function U1(t, e, n, l) {
    t.building.openings.push({
      id: e,
      name: `Escalier / rampe ${Xt(n.floor)} → ${Xt(l.floor)}`,
      floor: n.floor,
      wallId: "",
      center: { x: n.x + n.width / 2, y: n.y + Math.min(n.depth / 2, 1.5) },
      a: n.id,
      b: l.id,
      normal: { x: 0, y: -1 },
      width: 1.5,
      height: 2,
      sill: 0,
      fraction: 1,
      leakageArea: 0,
      kind: "vertical",
      rise: 3,
    });
  }
  function Vb(t, e, n = 3) {
    let l = R1(
      `Immeuble · cage ${t ? "cloisonnée" : "ouverte"} · ${e ? "exutoire toiture" : "sans exutoire"}`,
      n,
      t
        ? "Comparer le confinement des fumées portes étanches fermées puis ouvertes, et l’effet de la toiture."
        : "Observer la montée des fumées dans une cage ouverte et comparer avec ou sans exutoire en toiture.",
    );
    for (let a of [0, 1, 2]) {
      for (let [h, r, s, m, g] of [
        ["west", "Appartement A", 4, 6, "room"],
        ["stair", "Cage d’escalier", 10, 3, "stair"],
        ["east", "Appartement B", 13, 6, "room"],
      ])
        l.building.rooms.push({
          id: `${h}-${a}`,
          name: r,
          floor: a,
          elevation: a * 3,
          x: s,
          y: 2,
          width: m,
          depth: 8,
          height: 2.6,
          role: g,
        });
      (Ue(l, "north", a, 4, 2, 19, 2), Ue(l, "south", a, 4, 10, 19, 10));
      for (let [h, r] of [
        ["west", 4],
        ["split-a", 10],
        ["split-b", 13],
        ["east", 19],
      ])
        Ue(l, h, a, r, 2, r, 10);
      let i = ln(
          l,
          "door-a",
          "Porte appartement A",
          a,
          "split-a",
          10,
          7,
          `west-${a}`,
          `stair-${a}`,
          1,
          0,
          t ? 0 : 1,
        ),
        u = ln(
          l,
          "door-b",
          "Porte appartement B",
          a,
          "split-b",
          13,
          7,
          `stair-${a}`,
          `east-${a}`,
          1,
          0,
          t ? 0 : 1,
        );
      t || ((i.leakageArea = 0.02), (u.leakageArea = 0.02));
      let o = ln(
        l,
        "window-a",
        "Fenêtre A",
        a,
        "north",
        7,
        2,
        `west-${a}`,
        null,
        0,
        -1,
        0,
        1.8,
      );
      ((o.kind = "window"), (o.height = 1.2), (o.sill = 0.9));
      let f = ln(
        l,
        "window-b",
        "Fenêtre B",
        a,
        "north",
        16,
        2,
        `east-${a}`,
        null,
        0,
        -1,
        0,
        1.8,
      );
      ((f.kind = "window"),
        (f.height = 1.2),
        (f.sill = 0.9),
        a === 0 &&
          ln(
            l,
            "entry",
            "Entrée immeuble",
            0,
            "south",
            11.5,
            10,
            null,
            "stair-0",
            0,
            -1,
            1,
            1.5,
          ));
    }
    if ((A1(l), t))
      for (let a of [0, 1]) {
        let i = l.building.rooms.find((u) => u.id === `stair-${a}`);
        ((i.depth = 3),
          l.building.rooms.push({
            ...i,
            id: `landing-${a}`,
            name: "Palier",
            role: "room",
            y: 5,
            depth: 5,
          }),
          Ue(l, "stair-front", a, 10, 5, 13, 5),
          ln(
            l,
            "stair-door",
            "Porte étanche devant escalier",
            a,
            "stair-front",
            11.5,
            5,
            `landing-${a}`,
            `stair-${a}`,
            0,
            -1,
            0,
            1,
          ));
        for (let u of l.building.openings)
          u.floor === a &&
            !u.id.startsWith("stair-door-") &&
            (u.a === i.id && (u.a = `landing-${a}`),
            u.b === i.id && (u.b = `landing-${a}`));
      }
    for (let a = 0; a < 2; a++)
      U1(
        l,
        `stairs-${a}`,
        l.building.rooms.find((i) => i.id === `stair-${a}`),
        l.building.rooms.find((i) => i.id === `stair-${a + 1}`),
      );
    return (
      e &&
        l.building.openings.push({
          id: "roof",
          name: "Exutoire en toiture",
          kind: "roof",
          floor: 2,
          wallId: "",
          center: { x: 11.5, y: 8.6 },
          width: 1,
          height: 1,
          sill: 1.6,
          a: "stair-2",
          b: null,
          normal: { x: 0, y: -1 },
          fraction: 1,
          leakageArea: 0,
          rise: 1.3,
        }),
      l.fans.push(Da(l, { x: 11.5, y: 11.7 }, 0)),
      l.fires.push({
        id: "fire-1",
        floor: 0,
        roomId: "west-0",
        position: { x: 7, y: 4 },
        powerKW: [500, 800, 1e3, 1200, 1500, 1800][n - 1] ?? 1800,
        smokeGPS:
          Math.round(
            ([500, 800, 1e3, 1200, 1500, 1800][n - 1] ?? 1800) * 6e-4 * 20,
          ) / 20,
        delay: 0,
        active: !0,
      }),
      l
    );
  }
  function Xb(t, e, n = 7) {
    let l = R1(
      `Parking ${t} niveau${t > 1 ? "x" : ""} · ${e ? "entrée/sortie séparées" : "rampe commune"}`,
      n,
      "Comparer les parcours dans un parking ouvert, avec places à l’échelle, allée de 6 m, sauts-de-loup et deux cages cloisonnées.",
    );
    for (let a = -t; a <= -1; a++) {
      for (let [i, u, o, f, h, r, s] of [
        ["parking", "Parking", 4, 2, 18, 16, "parking"],
        ["stair-a", "Cage A", 1, 7, 3, 6, "stair"],
        ["stair-b", "Cage B", 22, 7, 3, 6, "stair"],
      ])
        l.building.rooms.push({
          id: `${i}-${a}`,
          name: u,
          x: o,
          y: f,
          width: h,
          depth: r,
          floor: a,
          elevation: a * 3,
          height: 2.6,
          role: s,
        });
      (Ue(l, "north", a, 4, 2, 22, 2),
        Ue(l, "south", a, 4, 18, 22, 18),
        Ue(l, "parking-west", a, 4, 2, 4, 18),
        Ue(l, "parking-east", a, 22, 2, 22, 18));
      for (let [i, u, o] of [
        ["a", 1, 4],
        ["b", 22, 25],
      ])
        (Ue(l, `cage-${i}-north`, a, u, 7, o, 7),
          Ue(l, `cage-${i}-south`, a, u, 13, o, 13),
          Ue(
            l,
            `cage-${i}-outer`,
            a,
            i === "a" ? u : o,
            7,
            i === "a" ? u : o,
            13,
          ));
      if (
        (ln(
          l,
          "door-a",
          "Porte étanche cage A",
          a,
          "parking-west",
          4,
          10,
          `stair-a-${a}`,
          `parking-${a}`,
          1,
          0,
          0,
        ),
        ln(
          l,
          "door-b",
          "Porte étanche cage B",
          a,
          "parking-east",
          22,
          10,
          `parking-${a}`,
          `stair-b-${a}`,
          1,
          0,
          0,
        ),
        a === -1)
      ) {
        ((ln(
          l,
          "entry",
          e ? "Rampe d’entrée" : "Rampe entrée / sortie commune",
          a,
          "south",
          13,
          18,
          null,
          "parking--1",
          0,
          -1,
          1,
          e ? 3.5 : 6,
        ).kind = "ramp"),
          e &&
            (ln(
              l,
              "exit",
              "Rampe de sortie",
              a,
              "south",
              19,
              18,
              "parking--1",
              null,
              0,
              1,
              1,
              3.5,
            ).kind = "ramp"));
        for (let [i, u] of [
          ["west", 8],
          ["east", 18],
        ])
          l.building.openings.push({
            id: `lightwell-${i}`,
            name: `Saut-de-loup ${i === "west" ? "A" : "B"}`,
            floor: a,
            kind: "lightwell",
            wallId: `wall-north-${a}`,
            center: { x: u, y: 2 },
            width: 1,
            height: 1,
            sill: 1.6,
            a: "parking--1",
            b: null,
            normal: { x: 0, y: -1 },
            fraction: 1,
            leakageArea: 0,
            rise: 4.3,
            lossFactor: 4,
          });
      }
    }
    for (let a = -t; a < -1; a++)
      for (let i of ["stair-a", "stair-b", "parking"]) {
        U1(
          l,
          `${i}-link-${a}`,
          l.building.rooms.find((o) => o.id === `${i}-${a}`),
          l.building.rooms.find((o) => o.id === `${i}-${a + 1}`),
        );
        let u = l.building.openings.at(-1);
        i === "parking" &&
          ((u.name = `Rampe ${Xt(a)} → ${Xt(a + 1)}`),
          (u.center = { x: 13, y: 10 }),
          (u.width = 6));
      }
    return (
      l.fans.push(Da(l, { x: 13, y: 19.7 }, -1, "mt236")),
      l.fires.push({
        id: "fire-1",
        floor: -t,
        roomId: `parking-${-t}`,
        position: { x: 7, y: 10 },
        powerKW: Math.min(3e3, n * 300),
        smokeGPS: n * 0.2,
        delay: 0,
        active: !0,
      }),
      l
    );
  }
  var Yi = [
    {
      id: "apartment",
      title: "01 · Appartement — initiation",
      create: () => {
        let t = Bi();
        return (
          (t.difficulty = 1),
          (t.fires[0].powerKW = 500),
          (t.fires[0].smokeGPS = 0.3),
          (t.objective =
            "Créer des foyers et ventilateurs puis tester une fenêtre d’extraction."),
          (t.fans = []),
          t
        );
      },
    },
    {
      id: "apartment-exit",
      title: "02 · Appartement — extraction ouverte",
      create: () => {
        let t = Yi[0].create();
        return (
          t.fans.push(Da(t, { x: 11, y: 11.7 }, 0)),
          (t.difficulty = 2),
          (t.name = "Appartement · exutoire ouvert"),
          (t.objective =
            "Comparer le débit traversant avec la fenêtre de la chambre ouverte et tester plusieurs ventilateurs."),
          (t.fires[0].powerKW = 800),
          (t.fires[0].smokeGPS = 0.45),
          (t.building.openings.find((e) => e.id === "w-bedroom").fraction = 1),
          t
        );
      },
    },
    ...[!0, !1].flatMap((t, e) =>
      [!1, !0].map((n, l) => ({
        id: `housing-${t}-${n}`,
        title: `0${3 + e * 2 + l} · Cage ${t ? "cloisonnée" : "ouverte"} · ${n ? "toiture ouverte" : "sans toiture"}`,
        create: () => Vb(t, n, 3 + e * 2 + l),
      })),
    ),
    ...[1, 3].flatMap((t, e) =>
      [!1, !0].map((n, l) => ({
        id: `parking-${t}-${n}`,
        title: `${7 + e * 2 + l} · Parking ${t} ${t === 1 ? "niveau" : "niveaux"} · ${n ? "accès séparés" : "accès commun"}`,
        create: () => Xb(t, n, 7 + e * 2 + l),
      })),
    ),
  ];
  var Ft = Pt(He(), 1);
  function Y1({ scenario: t, state: e, floor: n, onFloor: l }) {
    let a = [...new Set(t.building.rooms.map(R))].sort((f, h) => h - f),
      i = t.building.openings.find((f) => f.kind === "roof"),
      u = t.building.openings.filter((f) => f.kind === "lightwell"),
      o = (f) =>
        f.reduce((h, r) => h + e.rooms[r.id].massG, 0) /
        Math.max(
          0.01,
          f.reduce((h, r) => h + _l(r), 0),
        );
    return (0, Ft.jsxs)("div", {
      className: "section-view",
      role: "region",
      "aria-label": "Coupe du bâtiment",
      children: [
        (0, Ft.jsx)("strong", { children: "Coupe du bâtiment" }),
        (0, Ft.jsx)("span", {
          className: "section-subtitle",
          children: "Schéma · concentrations moyennes",
        }),
        (0, Ft.jsx)("div", {
          className: "section-roof",
          children: i
            ? `Toiture ${i.fraction > 0 ? "ouverte" : "fermée"}`
            : u.length
              ? `${u.length} sauts-de-loup sur S1`
              : "Sans ouvrant en toiture",
        }),
        a.map((f) => {
          let h = t.building.rooms.filter((g) => R(g) === f),
            r = h.filter((g) => g.role !== "stair"),
            s = [
              ...(r.length
                ? [{ name: `Volumes (${r.length})`, rooms: r }]
                : []),
              ...h
                .filter((g) => g.role === "stair")
                .map((g) => ({
                  name: g.name === "Cage d’escalier" ? "Escalier" : g.name,
                  rooms: [g],
                })),
            ],
            m = t.building.openings.filter(
              (g) =>
                g.kind === "vertical" &&
                t.building.rooms.find((S) => S.id === g.b)?.floor === f,
            );
          return (0, Ft.jsxs)(
            "div",
            {
              children: [
                (0, Ft.jsxs)("div", {
                  className: `section-level ${f === n ? "active" : ""}`,
                  children: [
                    (0, Ft.jsx)("button", {
                      onClick: () => l(f),
                      "aria-label": `Afficher ${Xt(f)}`,
                      children: Xt(f),
                    }),
                    (0, Ft.jsx)("div", {
                      children: s.map((g) => {
                        let S = o(g.rooms);
                        return (0, Ft.jsxs)(
                          "span",
                          {
                            style: {
                              background: `rgba(80,80,84,${Math.min(0.65, S * 3)})`,
                            },
                            title: g.rooms.map((T) => T.name).join(", "),
                            children: [
                              g.name,
                              (0, Ft.jsxs)("small", {
                                children: [Math.round(S * 1e3), " mg/m³"],
                              }),
                            ],
                          },
                          g.name,
                        );
                      }),
                    }),
                  ],
                }),
                m.length > 0 &&
                  (0, Ft.jsx)("div", {
                    className: "section-links",
                    children: m.map((g) => {
                      let S = e.flows.find((C) => C.id === g.id),
                        T = S?.net ?? 0;
                      return (0, Ft.jsxs)(
                        "span",
                        {
                          title: `${g.name} : ${Math.round(Math.abs(T) * 3600)} m³/h nets, ${Math.round((S?.exchange ?? 0) * 3600)} m³/h échangés/sens`,
                          children: [
                            Math.abs(T) > 0.005 ? (T > 0 ? "↑" : "↓") : "↕",
                            " ",
                            Math.round(
                              (Math.abs(T) + (S?.exchange ?? 0)) * 3600,
                            ),
                            " m³/h",
                          ],
                        },
                        g.id,
                      );
                    }),
                  }),
              ],
            },
            f,
          );
        }),
        (0, Ft.jsx)("div", {
          className: "section-note",
          children: "Niveau en rouge : plan affiché · ↕ échanges",
        }),
      ],
    });
  }
  function jt(t, e, n = 0) {
    return t.building.rooms.find(
      (l) =>
        R(l) === n &&
        e.x > l.x &&
        e.x < l.x + l.width &&
        e.y > l.y &&
        e.y < l.y + l.depth,
    );
  }
  var Zs = (t) => (t * Math.PI) / 180,
    Ra = (t) => ({ x: Math.cos(Zs(t)), y: Math.sin(Zs(t)) });
  function ks(t, e, n, l = 0) {
    let a = { x: n.x - e.x, y: n.y - e.y },
      i = (u, o) => u.x * o.y - u.y * o.x;
    for (let u of t.building.walls.filter((o) => R(o) === l)) {
      let o = { x: u.end.x - u.start.x, y: u.end.y - u.start.y },
        f = i(a, o);
      if (Math.abs(f) < 1e-9) continue;
      let h = { x: u.start.x - e.x, y: u.start.y - e.y },
        r = i(h, o) / f,
        s = i(h, a) / f;
      if (r <= 1e-5 || r >= 1 - 1e-5 || s < 0 || s > 1) continue;
      let m = { x: e.x + a.x * r, y: e.y + a.y * r };
      if (
        !t.building.openings.some(
          (g) =>
            g.wallId === u.id &&
            g.fraction > 0 &&
            (g.smokeStop ?? 0) < 1 &&
            Math.hypot(m.x - g.center.x, m.y - g.center.y) <
              (g.width * g.fraction) / 2,
        )
      )
        return !1;
    }
    return !0;
  }
  function j1(t) {
    return t.fans.map((e) => {
      let n = {
        fanId: e.id,
        openingId: null,
        coupling: 0,
        head: 0,
        freeFlow: 0,
        sign: 0,
      };
      if (!e.active || e.speed <= 0 || (e.duct && nn(e) === void 0)) return n;
      if (e.duct)
        return {
          fanId: e.id,
          openingId: `duct-${e.id}`,
          coupling: 1,
          head: e.pressurePa * e.speed ** 2,
          freeFlow: (e.nominalM3H / 3600) * e.speed,
          sign: 1,
        };
      let l = jt(t, e.position, R(e))?.id ?? null,
        a = Ra(e.angle),
        u = t.building.openings
          .flatMap((o) => {
            if (
              nl(o) ||
              R(o) !== R(e) ||
              o.fraction <= 0 ||
              (o.a !== l && o.b !== l)
            )
              return [];
            let f = o.center.x - e.position.x,
              h = o.center.y - e.position.y,
              r = Math.hypot(f, h);
            if (r < 0.15 || r > 8) return [];
            let s = (f * a.x + h * a.y) / r,
              m = Math.acos(Math.max(-1, Math.min(1, s))),
              g = Zs(e.cone / 2),
              S = l === o.a ? 1 : -1,
              T = S * (o.normal.x * a.x + o.normal.y * a.y);
            if (m > g || T < 0.15 || !ks(t, e.position, o.center, R(e)))
              return [];
            let C =
              (Math.cos(((m / g) * Math.PI) / 2) * T) / (1 + (r / 2.8) ** 2);
            return [{ opening: o, distance: r, coupling: C, sign: S }];
          })
          .sort((o, f) => o.distance - f.distance)[0];
      return u
        ? {
            fanId: e.id,
            openingId: u.opening.id,
            coupling: u.coupling,
            head: e.pressurePa * e.speed ** 2 * u.coupling,
            freeFlow: (e.nominalM3H / 3600) * e.speed * u.coupling,
            sign: u.sign,
          }
        : n;
    });
  }
  var Ks = 9.81,
    G1 = 0.62,
    Js = 1e-4,
    L1 = (t, e) =>
      (Math.sign(t) * (Math.sqrt(Math.abs(t) + Js) - Math.sqrt(Js))) /
      Math.sqrt(e),
    kb = (t, e) => 1 / (2 * Math.sqrt(e) * Math.sqrt(Math.abs(t) + Js));
  function Kb(t, e) {
    let n = t.map((i, u) => [...i, e[u]]),
      l = e.length;
    for (let i = 0; i < l; i++) {
      let u = i;
      for (let o = i + 1; o < l; o++)
        Math.abs(n[o][i]) > Math.abs(n[u][i]) && (u = o);
      if ((([n[i], n[u]] = [n[u], n[i]]), !(Math.abs(n[i][i]) < 1e-14)))
        for (let o = i + 1; o < l; o++) {
          let f = n[o][i] / n[i][i];
          for (let h = i; h <= l; h++) n[o][h] -= f * n[i][h];
        }
    }
    let a = Array(l).fill(0);
    for (let i = l - 1; i >= 0; i--)
      Math.abs(n[i][i]) < 1e-14 ||
        (a[i] =
          (n[i][l] -
            n[i].slice(i + 1, l).reduce((u, o, f) => u + o * a[i + 1 + f], 0)) /
          n[i][i]);
    return a;
  }
  function $s(t, e, n = []) {
    let l = t.building.rooms,
      a = (v) => (v === null ? -1 : l.findIndex((c) => c.id === v)),
      i = t.environment.temperatureC,
      u = Ra(t.environment.windAngle),
      o = j1(t),
      f = t.fans
        .filter((v) => v.duct && v.active && v.speed > 0 && nn(v) !== void 0)
        .map((v) => ({
          id: `duct-${v.id}`,
          name: "Gaine",
          kind: "vertical",
          wallId: "",
          center: v.duct.outlet,
          normal: { x: 0, y: 1 },
          width: (Math.PI * nn(v) ** 2) / 4,
          height: 1,
          sill: 0,
          fraction: 1,
          leakageArea: 0,
          a: jt(t, v.position, R(v))?.id ?? null,
          b: jt(t, v.duct.outlet, v.duct.floor)?.id ?? null,
        }))
        .filter((v) => v.a !== v.b),
      h = [...t.building.openings, ...f],
      r = h.flatMap((v) => {
        let c =
          (v.width * v.height * v.fraction + v.leakageArea) *
          (1 - (v.smokeStop ?? 0));
        if (c <= 0) return [];
        let p = a(v.a),
          b = a(v.b),
          z = p < 0 ? i : e[p],
          w = b < 0 ? i : e[b],
          O = v.sill + v.height / 2 - 1.3,
          x = (1.2 * Ks * O * (z - w)) / (i + 273.15);
        if (p < 0 || b < 0) {
          let L = -(p >= 0 ? 1 : -1) * (u.x * v.normal.x + u.y * v.normal.y),
            et = L >= 0 ? 0.6 * L ** 2 : -0.3 * L ** 2,
            It = 0.5 * 1.2 * t.environment.windMPS ** 2 * et;
          x += p < 0 ? It : -It;
        }
        let A = (1.2 / (2 * G1 ** 2 * c ** 2)) * (v.lossFactor ?? 1),
          E = t.fans.find((k) => `duct-${k.id}` === v.id);
        if (nl(v)) {
          let k = l[p],
            L = l[b],
            et = k ? (k.elevation ?? R(k) * 3) + k.height / 2 : 0,
            It = L
              ? (L.elevation ?? R(L) * 3) + L.height / 2
              : et + (v.rise ?? 1.3);
          x = (1.2 * Ks * (It - et) * ((z + w) / 2 - i)) / (i + 273.15);
        }
        if (E?.duct) {
          let k = E.duct,
            L = Math.max(
              k.length,
              Math.hypot(
                k.outlet.x - E.position.x,
                k.outlet.y - E.position.y,
                (k.floor - R(E)) * 3,
              ),
            );
          ((A = (1.2 / (2 * c ** 2)) * ((0.025 * L) / nn(E) + k.bendLoss + 1)),
            (x = 0));
        }
        let _ = 0,
          U = o.filter((k) => k.openingId === v.id),
          q = U.reduce((k, L) => k + L.freeFlow, 0);
        (q > 0 &&
          ((_ = U.reduce((k, L) => k + L.sign * L.head * L.freeFlow, 0) / q),
          (A += Math.abs(_) / q ** 2)),
          (x += _));
        let X = E
          ? 0
          : 0.22 *
            G1 *
            c *
            Math.sqrt((Ks * v.height * Math.abs(z - w)) / (i + 273.15));
        return [
          {
            id: v.id,
            a: p,
            b,
            source: x,
            resistance: A,
            exchange: X,
            fanHead: _,
          },
        ];
      }),
      s = l.length,
      m = new Set(),
      g = new Set();
    for (let v = 0; v < s; v++) {
      if (g.has(v)) continue;
      let c = [v],
        p = [],
        b = !1;
      for (; c.length; ) {
        let z = c.pop();
        if (!g.has(z)) {
          (g.add(z), p.push(z));
          for (let w of r)
            if (w.a === z || w.b === z) {
              let O = w.a === z ? w.b : w.a;
              O < 0 ? (b = !0) : g.has(O) || c.push(O);
            }
        }
      }
      b || m.add(p[0]);
    }
    let S = l.map((v, c) => n[c] ?? 0),
      T = (v) => {
        let c = Array(s).fill(0);
        for (let p of r) {
          let b = L1(
            (p.a < 0 ? 0 : v[p.a]) - (p.b < 0 ? 0 : v[p.b]) + p.source,
            p.resistance,
          );
          (p.a >= 0 && (c[p.a] += b), p.b >= 0 && (c[p.b] -= b));
        }
        return c;
      };
    for (let v = 0; v < 45; v++) {
      let c = T(S);
      if (Math.max(...c.map(Math.abs)) < 1e-8) break;
      let p = Array.from({ length: s }, () => Array(s).fill(0));
      for (let x of r) {
        let A = kb(
          (x.a < 0 ? 0 : S[x.a]) - (x.b < 0 ? 0 : S[x.b]) + x.source,
          x.resistance,
        );
        (x.a >= 0 && (p[x.a][x.a] += A),
          x.b >= 0 && (p[x.b][x.b] += A),
          x.a >= 0 && x.b >= 0 && ((p[x.a][x.b] -= A), (p[x.b][x.a] -= A)));
      }
      for (let x of m) (p[x].fill(0), (p[x][x] = 1), (c[x] = S[x]));
      let b = Kb(
          p,
          c.map((x) => -x),
        ),
        z = T(S).reduce((x, A) => x + A * A, 0),
        w = 1,
        O = S;
      for (let x = 0; x < 18; x++) {
        O = S.map((E, _) => (m.has(_) ? 0 : E + w * b[_]));
        let A = T(O).reduce((E, _) => E + _ * _, 0);
        if (A <= z * (1 - 0.25 * w) || A < 1e-16) break;
        w /= 2;
      }
      S = O;
    }
    let C = h.map((v) => {
      let c = r.find((b) => b.id === v.id);
      if (!c)
        return {
          id: v.id,
          a: v.a,
          b: v.b,
          net: 0,
          ab: 0,
          ba: 0,
          exchange: 0,
          fanHead: 0,
        };
      let p = L1(
        (c.a < 0 ? 0 : S[c.a]) - (c.b < 0 ? 0 : S[c.b]) + c.source,
        c.resistance,
      );
      return {
        id: v.id,
        a: v.a,
        b: v.b,
        net: p,
        ab: Math.max(p, 0) + c.exchange,
        ba: Math.max(-p, 0) + c.exchange,
        exchange: c.exchange,
        fanHead: c.fanHead,
      };
    });
    return {
      pressures: S,
      flows: C,
      captures: o,
      residual: Math.max(...T(S).map(Math.abs)),
    };
  }
  var V1 = (t) =>
      JSON.stringify({
        rooms: t.building.rooms,
        walls: t.building.walls,
        openings: t.building.openings.map(
          ({ fraction: e, leakageArea: n, smokeStop: l, ...a }) => a,
        ),
      }),
    ji = class {
      scenario;
      ticks = 0;
      masses;
      energies;
      pressures;
      emitted = 0;
      exhausted = 0;
      constructor(e) {
        ((this.scenario = tn(e)),
          this.scenario.fans.forEach(zn),
          (this.masses = e.building.rooms.map(() => 0)),
          (this.energies = [...this.masses]),
          (this.pressures = [...this.masses]));
      }
      configure(e) {
        if (V1(e) !== V1(this.scenario))
          throw new Error(
            "La géométrie a changé : réinitialiser la simulation.",
          );
        let n =
          this.scenario.environment.temperatureC - e.environment.temperatureC;
        ((this.energies = this.energies.map(
          (l, a) => l + n * 1.2 * 1.005 * _l(e.building.rooms[a]),
        )),
          (this.scenario = tn(e)),
          this.scenario.fans.forEach(zn));
      }
      get time() {
        return this.ticks * 0.1;
      }
      step(e = 1) {
        if (!Number.isInteger(e) || e < 0 || e > 1e5)
          throw new Error("Nombre de pas invalide.");
        for (let n = 0; n < e; n++) this.advance();
        return this.snapshot();
      }
      advance() {
        let e = this.scenario,
          n = e.building.rooms,
          l = n.map(_l),
          a = l.map((m) => 1.2 * 1.005 * m),
          i = this.energies.map(
            (m, g) => e.environment.temperatureC + m / a[g],
          ),
          u = $s(e, i, this.pressures);
        this.pressures = u.pressures;
        let o = new Map(n.map((m, g) => [m.id, g])),
          f = n.map(() => 0);
        for (let m of u.flows)
          (m.a !== null && (f[o.get(m.a)] += m.ab),
            m.b !== null && (f[o.get(m.b)] += m.ba));
        let h = Math.max(...f.map((m, g) => (m * 0.1) / l[g])),
          r = Math.max(1, Math.ceil(h / 0.4)),
          s = 0.1 / r;
        for (let m = 0; m < r; m++) {
          let g = n.map(() => 0),
            S = n.map(() => 0),
            T = (C, v, c) => {
              if (C === null || c <= 0) return;
              let p = o.get(C),
                b = (c * s * this.masses[p]) / l[p],
                z = (c * s * this.energies[p]) / l[p];
              if (((g[p] -= b), (S[p] -= z), v === null)) this.exhausted += b;
              else {
                let w = o.get(v);
                ((g[w] += b), (S[w] += z));
              }
            };
          for (let C of u.flows) (T(C.a, C.b, C.ab), T(C.b, C.a, C.ba));
          for (let C of e.fires) {
            if (!C.active) continue;
            let v = this.time + m * s,
              c = Math.max(0, v + s - Math.max(v, C.delay));
            if (!c) continue;
            let p = o.get(C.roomId),
              b = C.smokeGPS * c;
            ((g[p] += b), (this.emitted += b), (S[p] += C.powerKW * 0.2 * c));
          }
          for (let C = 0; C < n.length; C++)
            ((this.masses[C] = Math.max(0, this.masses[C] + g[C])),
              (this.energies[C] =
                (this.energies[C] + S[C]) * Math.exp(-s / 180)));
        }
        this.ticks++;
      }
      snapshot() {
        let e = this.scenario,
          n = this.energies.map(
            (i, u) =>
              e.environment.temperatureC +
              i / (1.2 * 1.005 * _l(e.building.rooms[u])),
          ),
          l = $s(e, n, this.pressures),
          a = this.masses.reduce((i, u) => i + u, 0);
        return {
          time: this.time,
          rooms: Object.fromEntries(
            e.building.rooms.map((i, u) => [
              i.id,
              {
                massG: this.masses[u],
                concentration: this.masses[u] / _l(i),
                temperatureC: n[u],
                pressurePa: l.pressures[u],
              },
            ]),
          ),
          flows: l.flows,
          captures: l.captures,
          emittedG: this.emitted,
          exhaustedG: this.exhausted,
          massG: a,
          massErrorG: a + this.exhausted - this.emitted,
          flowResidualM3S: l.residual,
        };
      }
    };
  function Ho(t) {
    if (t.length > 1e6)
      throw new Error("Fichier trop volumineux (1 Mo maximum).");
    let e;
    try {
      e = JSON.parse(t);
    } catch {
      throw new Error("Le fichier ne contient pas un JSON valide.");
    }
    let n = (s) => {
        throw new Error(`Scénario invalide : ${s}.`);
      },
      l = (s, m) => {
        (!s || typeof s != "object" || Array.isArray(s)) && n(m);
      },
      a = (s, m) => {
        (typeof s != "string" || !s.trim() || s.length > 160) && n(m);
      },
      i = (s, m, g, S) => {
        (typeof s != "number" || !Number.isFinite(s) || s < m || s > g) && n(S);
      },
      u = (s, m) => {
        (l(s, m), i(s.x, -100, 200, m), i(s.y, -100, 200, m));
      },
      o = (s, m, g) => {
        (!Array.isArray(s) || !s.length || s.length > m) && n(g);
      };
    (l(e, "document"),
      e.version !== 1 && n("version non prise en charge"),
      e.objective !== void 0 &&
        (typeof e.objective != "string" || e.objective.length > 1e3) &&
        n("objectif"),
      e.difficulty !== void 0 && i(e.difficulty, 1, 10, "difficulté"),
      a(e.name, "nom"),
      l(e.building, "bâtiment"),
      a(e.building.name, "nom du bâtiment"));
    let f = e.building;
    (o(f.rooms, 80, "pièces"),
      o(f.walls, 500, "murs"),
      o(f.openings, 300, "ouvrants"));
    for (let s of [e.fires, e.fans])
      (!Array.isArray(s) || s.length > 20) &&
        n("20 équipements par type maximum");
    let h = new Set(),
      r = (s) => {
        (a(s, "identifiant"),
          (h.has(s) || !/^[a-zA-Z0-9_-]+$/.test(s)) &&
            n("identifiant dupliqué ou interdit"),
          h.add(s));
      };
    for (let s of f.rooms)
      (l(s, "pièce"),
        r(s.id),
        a(s.name, "nom de pièce"),
        u(s, "position de pièce"),
        i(R(s), -10, 20, "niveau"),
        Number.isInteger(R(s)) || n("niveau entier"),
        s.elevation !== void 0 && i(s.elevation, -50, 100, "altitude"),
        i(s.width, 0.5, 100, "largeur"),
        i(s.depth, 0.5, 100, "profondeur"),
        i(s.height, 1, 10, "hauteur"));
    for (let s = 0; s < f.rooms.length; s++)
      for (let m = s + 1; m < f.rooms.length; m++) {
        let g = f.rooms[s],
          S = f.rooms[m];
        R(g) === R(S) &&
          Math.min(g.x + g.width, S.x + S.width) - Math.max(g.x, S.x) > 1e-6 &&
          Math.min(g.y + g.depth, S.y + S.depth) - Math.max(g.y, S.y) > 1e-6 &&
          n("pièces qui se chevauchent");
      }
    for (let s of f.walls) {
      (l(s, "mur"),
        r(s.id),
        i(R(s), -10, 20, "niveau du mur"),
        u(s.start, "début de mur"),
        u(s.end, "fin de mur"),
        ((s.start.x !== s.end.x && s.start.y !== s.end.y) ||
          Math.hypot(s.end.x - s.start.x, s.end.y - s.start.y) < 0.1) &&
          n("mur non orthogonal ou trop court"));
      for (let m of f.rooms.filter((g) => R(g) === R(s)))
        (s.start.x === s.end.x
          ? s.start.x > m.x + 1e-6 &&
            s.start.x < m.x + m.width - 1e-6 &&
            Math.min(s.start.y, s.end.y) < m.y + m.depth - 1e-6 &&
            Math.max(s.start.y, s.end.y) > m.y + 1e-6
          : s.start.y > m.y + 1e-6 &&
            s.start.y < m.y + m.depth - 1e-6 &&
            Math.min(s.start.x, s.end.x) < m.x + m.width - 1e-6 &&
            Math.max(s.start.x, s.end.x) > m.x + 1e-6) &&
          n("mur coupant une pièce");
    }
    for (let s of f.rooms)
      for (let [m, g, S, T] of [
        [!0, s.x, s.y, s.y + s.depth],
        [!0, s.x + s.width, s.y, s.y + s.depth],
        [!1, s.y, s.x, s.x + s.width],
        [!1, s.y + s.depth, s.x, s.x + s.width],
      ]) {
        let C = f.walls
            .filter((c) => R(c) === R(s))
            .filter((c) =>
              m
                ? c.start.x === g && c.end.x === g
                : c.start.y === g && c.end.y === g,
            )
            .map((c) =>
              m
                ? [Math.min(c.start.y, c.end.y), Math.max(c.start.y, c.end.y)]
                : [Math.min(c.start.x, c.end.x), Math.max(c.start.x, c.end.x)],
            )
            .sort((c, p) => c[0] - p[0]),
          v = S;
        for (let [c, p] of C) c <= v + 1e-6 && p > v && (v = p);
        v < T - 1e-6 && n(`contour incomplet de ${s.name}`);
      }
    for (let s of f.openings) {
      if (
        (l(s, "ouvrant"),
        r(s.id),
        a(s.name, "nom d’ouvrant"),
        u(s.center, "position d’ouvrant"),
        ["door", "ramp", "window", "vertical", "roof", "lightwell"].includes(
          s.kind,
        ) || n("type d’ouvrant"),
        i(s.width, 0.1, 10, "largeur d’ouvrant"),
        i(s.height, 0.1, 5, "hauteur d’ouvrant"),
        i(s.sill, 0, 4, "allège"),
        i(s.fraction, 0, 1, "fraction d’ouverture"),
        i(s.leakageArea, 0, 0.2, "perméabilité"),
        s.smokeStop !== void 0 &&
          (i(s.smokeStop, 0, 1, "réduction du stop-fumée"),
          s.kind !== "door" && n("stop-fumée réservé aux portes")),
        u(s.normal, "normale"),
        i(R(s), -10, 20, "niveau de l’ouvrant"),
        s.lossFactor !== void 0 && i(s.lossFactor, 1, 100, "résistance"),
        s.rise !== void 0 && i(s.rise, 0.1, 100, "dénivelé"),
        nl(s))
      ) {
        let p = f.rooms.find((z) => z.id === s.a),
          b = f.rooms.find((z) => z.id === s.b);
        if (
          ((!p || (s.b !== null && !b) || s.a === s.b) &&
            n("liaison verticale"),
          R(p) !== R(s) && n("niveau de la liaison verticale"),
          s.kind === "lightwell" && s.wallId)
        ) {
          let z = f.walls.find((E) => E.id === s.wallId);
          (!z || R(z) !== R(s)) && n("mur de saut-de-loup");
          let w = z.start.x === z.end.x;
          (w
            ? Math.abs(s.center.x - z.start.x) > 1e-6 ||
              Math.abs(s.normal.x) !== 1 ||
              s.normal.y !== 0
            : Math.abs(s.center.y - z.start.y) > 1e-6 ||
              Math.abs(s.normal.y) !== 1 ||
              s.normal.x !== 0) && n("saut-de-loup hors du mur");
          let O = w ? s.center.y : s.center.x,
            x = w ? Math.min(z.start.y, z.end.y) : Math.min(z.start.x, z.end.x),
            A = w ? Math.max(z.start.y, z.end.y) : Math.max(z.start.x, z.end.x);
          ((O - s.width / 2 < x - 1e-6 || O + s.width / 2 > A + 1e-6) &&
            n("saut-de-loup dépassant le mur"),
            (jt(
              e,
              {
                x: s.center.x - s.normal.x * 0.01,
                y: s.center.y - s.normal.y * 0.01,
              },
              R(s),
            )?.id !== s.a ||
              jt(
                e,
                {
                  x: s.center.x + s.normal.x * 0.01,
                  y: s.center.y + s.normal.y * 0.01,
                },
                R(s),
              )) &&
              n("raccord du saut-de-loup"));
        } else
          jt(e, s.center, R(p))?.id !== p.id &&
            n("position de liaison verticale");
        (s.kind === "vertical" &&
          (!b || R(b) <= R(p) || jt(e, s.center, R(b))?.id !== b.id) &&
          n("communication entre niveaux"),
          s.kind !== "vertical" && s.b !== null && n("exutoire extérieur"));
        continue;
      }
      let m = f.walls.find((p) => p.id === s.wallId);
      (!m || R(m) !== R(s)) && n("mur d’ouvrant introuvable");
      let g = m.start.x === m.end.x;
      (g
        ? Math.abs(s.center.x - m.start.x) > 1e-6 ||
          Math.abs(s.normal.x) !== 1 ||
          s.normal.y !== 0
        : Math.abs(s.center.y - m.start.y) > 1e-6 ||
          Math.abs(s.normal.y) !== 1 ||
          s.normal.x !== 0) && n("ouvrant hors du mur ou normale invalide");
      let S = g ? s.center.y : s.center.x,
        T = g ? Math.min(m.start.y, m.end.y) : Math.min(m.start.x, m.end.x),
        C = g ? Math.max(m.start.y, m.end.y) : Math.max(m.start.x, m.end.x);
      ((S - s.width / 2 < T - 1e-6 || S + s.width / 2 > C + 1e-6) &&
        n("ouvrant dépassant son mur"),
        (s.a === s.b ||
          (s.a !== null && !f.rooms.some((p) => p.id === s.a)) ||
          (s.b !== null && !f.rooms.some((p) => p.id === s.b))) &&
          n("connexion entre pièces"));
      let v =
          jt(
            e,
            {
              x: s.center.x - s.normal.x * 0.01,
              y: s.center.y - s.normal.y * 0.01,
            },
            R(s),
          )?.id ?? null,
        c =
          jt(
            e,
            {
              x: s.center.x + s.normal.x * 0.01,
              y: s.center.y + s.normal.y * 0.01,
            },
            R(s),
          )?.id ?? null;
      (v !== s.a || c !== s.b) && n("connexion incompatible avec la géométrie");
      for (let p of [s.a, s.b])
        p !== null &&
          s.sill + s.height > f.rooms.find((b) => b.id === p).height &&
          n("ouvrant dépassant le plafond");
      for (let p of f.openings)
        p !== s &&
          p.wallId === s.wallId &&
          Math.hypot(p.center.x - s.center.x, p.center.y - s.center.y) <
            (p.width + s.width) / 2 - 1e-6 &&
          n("ouvrants qui se chevauchent");
    }
    for (let s of e.fires)
      (l(s, "foyer"),
        r(s.id),
        i(R(s), -10, 20, "niveau du foyer"),
        (!Number.isInteger(R(s)) || !f.rooms.some((m) => R(m) === R(s))) &&
          n("niveau du foyer"),
        u(s.position, "position du foyer"),
        jt(e, s.position, R(s))?.id !== s.roomId && n("foyer hors de sa pièce"),
        i(s.powerKW, 0, 3e3, "puissance du feu"),
        i(s.smokeGPS, 0, 10, "débit de fumée"),
        i(s.delay, 0, 3600, "délai du foyer"),
        typeof s.active != "boolean" && n("état du foyer"));
    for (let s of e.fans)
      (l(s, "ventilateur"),
        r(s.id),
        i(R(s), -10, 20, "niveau du ventilateur"),
        (!Number.isInteger(R(s)) || !f.rooms.some((m) => R(m) === R(s))) &&
          n("niveau du ventilateur"),
        u(s.position, "position du ventilateur"),
        f.walls
          .filter((m) => R(m) === R(s))
          .some((m) =>
            m.start.x === m.end.x
              ? Math.abs(s.position.x - m.start.x) < 0.05 &&
                s.position.y >= Math.min(m.start.y, m.end.y) &&
                s.position.y <= Math.max(m.start.y, m.end.y)
              : Math.abs(s.position.y - m.start.y) < 0.05 &&
                s.position.x >= Math.min(m.start.x, m.end.x) &&
                s.position.x <= Math.max(m.start.x, m.end.x),
          ) && n("ventilateur placé dans un mur"),
        i(s.angle, 0, 360, "orientation"),
        i(s.nominalM3H, 1e3, 5e5, "débit nominal"),
        i(s.speed, 0, 1, "vitesse"),
        i(s.cone, 10, 120, "angle de diffusion"),
        i(s.pressurePa, 1, 300, "pression du ventilateur"),
        typeof s.active != "boolean" && n("état du ventilateur"),
        s.model !== void 0 && a(s.model, "modèle du ventilateur"),
        s.duct !== void 0 &&
          (l(s.duct, "gaine"),
          u(s.duct.outlet, "sortie de gaine"),
          i(s.duct.floor, -10, 20, "niveau de sortie"),
          Number.isInteger(s.duct.floor) || n("niveau de sortie"),
          s.duct.diameter !== void 0 &&
            i(s.duct.diameter, 0.2, 3, "diamètre de gaine"),
          i(s.duct.length, 0.1, 200, "longueur de gaine"),
          i(s.duct.bendLoss, 0, 30, "pertes singulières"),
          jt(e, s.duct.outlet, s.duct.floor) ||
            n("sortie de gaine hors bâtiment"),
          zn(s)));
    return (
      l(e.environment, "conditions extérieures"),
      i(e.environment.temperatureC, -20, 45, "température extérieure"),
      i(e.environment.windMPS, 0, 20, "vitesse du vent"),
      i(e.environment.windAngle, 0, 360, "direction du vent"),
      e
    );
  }
  var X1 = (t) => JSON.stringify(Ho(JSON.stringify(t)), null, 2);
  var D = Pt(He(), 1),
    Q1 = {
      wind: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M3 7h12a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 17h6a2 2 0 1 1-2 2",
        }),
      }),
      fan: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "1.5" }),
          (0, D.jsx)("path", {
            d: "M12 10.5C8 5 16 4 15 8l-2 3M13.5 12C20 11 17 19 14 16l-2-2.5M11 13C9 20 3 14 7 12l3-1",
          }),
        ],
      }),
      fire: (0, D.jsx)("path", {
        d: "M13 3c1 5-3 5-2 9 2-1 3-3 3-5 5 4 7 9 3 12-3 3-10 2-11-2-2-5 4-7 7-14Z",
      }),
      cursor: (0, D.jsx)("path", { d: "m5 3 14 10-7 1-3 7-4-18Z" }),
      hand: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M8 12V6a2 2 0 0 1 4 0v6-8a2 2 0 0 1 4 0v9-6a2 2 0 0 1 4 0v10c0 4-3 6-7 6-3 0-4-2-6-4l-4-5c-2-3 1-4 3-2l2 2",
        }),
      }),
      door: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("path", { d: "M4 21h16M6 21V3h12v18M9 21V6l7-2v17" }),
          (0, D.jsx)("path", { d: "M13 13h.01" }),
        ],
      }),
      window: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("rect", {
            x: "4",
            y: "3",
            width: "16",
            height: "18",
            rx: "1",
          }),
          (0, D.jsx)("path", { d: "M12 3v18M4 12h16" }),
        ],
      }),
      layers: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "m12 3 10 5-10 5L2 8l10-5Zm-9 10 9 5 9-5M3 18l9 5 9-5",
        }),
      }),
      play: (0, D.jsx)("path", { d: "m8 4 13 8L8 20V4Z" }),
      pause: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", { d: "M8 4v16M16 4v16" }),
      }),
      reset: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", { d: "M4 5v6h6M4 11a8 8 0 1 1 1 6" }),
      }),
      save: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M4 3h13l4 4v14H3V3h1ZM7 3v6h10V3M7 21v-8h10v8",
        }),
      }),
      upload: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M12 16V3m-5 5 5-5 5 5M3 16v5h18v-5",
        }),
      }),
      download: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M12 3v13m-5-5 5 5 5-5M3 16v5h18v-5",
        }),
      }),
      chevron: (0, D.jsx)("path", { d: "m9 5 7 7-7 7" }),
      help: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
          (0, D.jsx)("path", { d: "M9 8a3 3 0 0 1 6 0c0 3-3 2-3 5M12 17h.01" }),
        ],
      }),
      close: (0, D.jsx)("path", { d: "m6 6 12 12M6 18 18 6" }),
      plus: (0, D.jsx)("path", { d: "M12 5v14M5 12h14" }),
      minus: (0, D.jsx)("path", { d: "M5 12h14" }),
      fit: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",
        }),
      }),
      eye: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("path", {
            d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z",
          }),
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "3" }),
        ],
      }),
      cloud: (0, D.jsx)("path", {
        d: "M6 18a5 5 0 1 1 0-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1-1 9H6Z",
      }),
      arrow: (0, D.jsx)("path", { d: "M3 12h18m-6-6 6 6-6 6" }),
      shield: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("path", { d: "m12 2 9 4v7c0 5-9 9-9 9s-9-4-9-9V6l9-4Z" }),
          (0, D.jsx)("path", { d: "m8 12 3 3 5-6" }),
        ],
      }),
      chart: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", { d: "M3 3v18h18M6 16l5-5 4 2 6-8" }),
      }),
      image: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("rect", {
            x: "3",
            y: "3",
            width: "18",
            height: "18",
            rx: "2",
          }),
          (0, D.jsx)("circle", { cx: "8", cy: "8", r: "2" }),
          (0, D.jsx)("path", { d: "m3 18 6-6 4 4 3-3 5 5" }),
        ],
      }),
      settings: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("path", { d: "M4 7h16M4 17h16" }),
          (0, D.jsx)("circle", { cx: "9", cy: "7", r: "3" }),
          (0, D.jsx)("circle", { cx: "15", cy: "17", r: "3" }),
        ],
      }),
      building: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M3 21h18M5 21V3h14v18M9 7h1m4 0h1M9 11h1m4 0h1M10 21v-6h4v6",
        }),
      }),
      grid: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("rect", {
            x: "3",
            y: "3",
            width: "18",
            height: "18",
            rx: "1",
          }),
          (0, D.jsx)("path", { d: "M3 9h18M3 15h18M9 3v18M15 3v18" }),
        ],
      }),
      check: (0, D.jsx)("path", { d: "m5 12 4 4L20 5" }),
      compass: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
          (0, D.jsx)("path", { d: "m16 8-2 6-6 2 2-6 6-2Z" }),
        ],
      }),
    };
  function G({ name: t, size: e = 18, style: n, className: l = "" }) {
    return (0, D.jsx)("svg", {
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: n,
      className: l,
      "aria-hidden": "true",
      children: Q1[t] ?? Q1.wind,
    });
  }
  var Wt = Pt(Hl(), 1);
  var Gi = (t, e) =>
    t.x < e.x + e.width - 1e-6 &&
    t.x + t.width > e.x + 1e-6 &&
    t.y < e.y + e.depth - 1e-6 &&
    t.y + t.depth > e.y + 1e-6;
  function Ws(t, e) {
    return t.building.openings
      .filter(
        (n) =>
          R(n) === R(e) &&
          (n.a === e.id || n.b === e.id) &&
          ["door", "ramp", "window", "lightwell"].includes(n.kind),
      )
      .map((n) => {
        let l = n.kind === "door" ? n.width + 0.2 : n.kind === "ramp" ? 2 : 0.7,
          a = n.width + 0.4;
        if (n.normal.x !== 0)
          return {
            x: n.center.x <= e.x + 0.01 ? n.center.x : n.center.x - l,
            y: n.center.y - a / 2,
            width: l,
            depth: a,
          };
        let i = n.center.y <= e.y + 0.01;
        return {
          x: n.center.x - a / 2,
          y: i ? n.center.y : n.center.y - l,
          width: a,
          depth: l,
        };
      });
  }
  var qo = (t) =>
    t.kind === "lightwell" && t.wallId
      ? { x: t.center.x + t.normal.x * 0.5, y: t.center.y + t.normal.y * 0.5 }
      : t.center;
  function Z1(t, e) {
    let n = [],
      l = Ws(t, e),
      a = 0.1,
      i = (h) => !l.some((r) => Gi(h, r)) && !n.some((r) => Gi(h, r)),
      u = (h, r, s, m = !1) => {
        for (let g of m ? [!1, !0] : [!1]) {
          let S = g ? s : r,
            T = g ? r : s;
          if (S > e.width - 2 * a || T > e.depth - 2 * a) continue;
          let C = [e.x + a, e.x + e.width - S - a],
            c = [e.y + a, e.y + e.depth - T - a].flatMap((b) =>
              C.map((z) => ({ x: z, y: b, width: S, depth: T })),
            );
          for (let b = e.y + a; b <= e.y + e.depth - T - a + 1e-6; b += 0.25)
            for (let z = e.x + a; z <= e.x + e.width - S - a + 1e-6; z += 0.25)
              c.push({ x: z, y: b, width: S, depth: T });
          let p = c.find(i);
          if (p) return (n.push({ ...p, kind: h, rotated: g }), !0);
        }
        return !1;
      };
    if (e.role === "parking") {
      if (e.depth >= 16 && e.width >= 5) {
        let h = 0;
        for (let r of ["north", "south"])
          for (let s = e.x + 0.25; s + 2.5 <= e.x + e.width - 0.24; s += 2.5) {
            let m = {
              x: s,
              y: r === "north" ? e.y : e.y + e.depth - 5,
              width: 2.5,
              depth: 5,
            };
            i(m) && n.push({ ...m, kind: "stall", back: r, label: `P${++h}` });
          }
      }
      return n;
    }
    if (e.role === "stair")
      return (
        n.push({
          kind: "stairs",
          x: e.x + 0.3,
          y: e.y + 0.2,
          width: e.width - 0.6,
          depth: Math.min(2, e.depth - 1.6),
        }),
        n
      );
    if (
      t.building.rooms.length === 6 &&
      [
        ["living", 4, 2, 6, 4],
        ["kitchen", 4, 6, 6, 4],
        ["hall", 10, 2, 2, 8],
        ["bedroom", 12, 2, 6, 4],
        ["bedroom2", 12, 6, 3.6, 4],
        ["bath", 15.6, 6, 2.4, 4],
      ].every(([h, r, s, m, g]) =>
        t.building.rooms.some(
          (S) =>
            S.id === h &&
            S.x === r &&
            S.y === s &&
            S.width === m &&
            S.depth === g &&
            R(S) === R(e),
        ),
      )
    ) {
      let r = {
        kitchen: [
          { kind: "counter", x: 4.1, y: 6.05, width: 5.8, depth: 0.65 },
          { kind: "table", x: 6.2, y: 7.65, width: 1.6, depth: 0.9 },
          ...[6.35, 7.2].flatMap((s) => [
            { kind: "chair", x: s, y: 7.15, width: 0.45, depth: 0.35 },
            {
              kind: "chair",
              x: s,
              y: 8.7,
              width: 0.45,
              depth: 0.35,
              flipped: !0,
            },
          ]),
          {
            kind: "chair",
            x: 5.7,
            y: 7.9,
            width: 0.35,
            depth: 0.45,
            rotated: !0,
            flipped: !0,
          },
          {
            kind: "chair",
            x: 7.95,
            y: 7.9,
            width: 0.35,
            depth: 0.45,
            rotated: !0,
          },
        ],
        living: [
          {
            kind: "sofa",
            x: 4.1,
            y: 5.05,
            width: 2.3,
            depth: 0.85,
            flipped: !0,
          },
          { kind: "table", x: 4.7, y: 3.9, width: 1.1, depth: 0.6 },
          { kind: "tv", x: 8.85, y: 2.1, width: 0.95, depth: 0.4 },
        ],
        bedroom: [
          {
            kind: "bed",
            x: 13.3,
            y: 3.85,
            width: 1.8,
            depth: 2.1,
            flipped: !0,
          },
          { kind: "wardrobe", x: 12.1, y: 2.1, width: 1.2, depth: 0.55 },
        ],
        bedroom2: [
          { kind: "bed", x: 13.15, y: 6.05, width: 1.4, depth: 2.1 },
          {
            kind: "wardrobe",
            x: 15.05,
            y: 6.1,
            width: 0.55,
            depth: 1.2,
            rotated: !0,
          },
        ],
      }[e.id];
      if (r && r.every((s) => !l.some((m) => Gi(s, m)))) return r;
    }
    let f = e.name.toLocaleLowerCase("fr");
    return (
      f.includes("chambre")
        ? (u("bed", 1.6, 2, !0) || u("bed", 0.9, 2, !0),
          u("wardrobe", 1.2, 0.55, !0))
        : f.includes("séjour") || f.includes("salon")
          ? (u("sofa", 2.3, 0.85, !0), u("table", 1.1, 0.6, !0))
          : f.includes("cuisine")
            ? (u("counter", 2.2, 0.65, !0), u("table", 0.8, 0.6, !0))
            : (f.includes("eau") || f.includes("bain")) &&
              (u("shower", 0.85, 0.85),
              u("wc", 0.5, 0.7, !0),
              u("sink", 0.5, 0.4, !0)),
      n
    );
  }
  function k1(t, e, n, l, a, i) {
    (t.save(),
      t.beginPath(),
      t.rect(l(n.x) + 1, a(n.y) + 1, n.width * i - 2, n.depth * i - 2),
      t.clip(),
      (t.strokeStyle = "#bfc1c4"),
      (t.fillStyle = "#f1f1f2"),
      (t.lineWidth = Math.max(0.8, 0.025 * i)),
      (t.lineJoin = "round"));
    for (let u of Z1(e, n)) {
      (t.save(), t.translate(l(u.x), a(u.y)));
      let o = u.rotated ? u.depth : u.width,
        f = u.rotated ? u.width : u.depth;
      (u.rotated && (t.translate(u.width * i, 0), t.rotate(Math.PI / 2)),
        u.flipped && (t.translate(o * i, f * i), t.rotate(Math.PI)));
      let h = (m, g, S, T, C = !0) => {
          (C && t.fillRect(m * i, g * i, S * i, T * i),
            t.strokeRect(m * i, g * i, S * i, T * i));
        },
        r = (m, g, S, T) => {
          (t.beginPath(),
            t.moveTo(m * i, g * i),
            t.lineTo(S * i, T * i),
            t.stroke());
        },
        s = (m, g, S, T) => {
          (t.beginPath(),
            t.ellipse(m * i, g * i, S * i, T * i, 0, 0, Math.PI * 2),
            t.fill(),
            t.stroke());
        };
      switch (u.kind) {
        case "bed":
          (h(0, 0, o, f),
            h(0, 0, o, 0.15),
            h(0.12, 0.25, o / 2 - 0.18, 0.35),
            h(o / 2 + 0.06, 0.25, o / 2 - 0.18, 0.35),
            r(0, 0.85, o, 0.85));
          break;
        case "sofa":
          (h(0, 0, o, f),
            h(0, 0, o, 0.16),
            h(0, 0, 0.16, f),
            h(o - 0.16, 0, 0.16, f),
            r(o / 3, 0.16, o / 3, f),
            r((o * 2) / 3, 0.16, (o * 2) / 3, f));
          break;
        case "counter":
          h(0, 0, o, f);
          for (let m = 0.6; m < o; m += 0.6) r(m, 0, m, f);
          h(0.2, 0.12, 0.65, 0.4);
          for (let m of [o - 0.55, o - 0.3])
            for (let g of [0.2, 0.43]) s(m, g, 0.075, 0.075);
          break;
        case "wardrobe":
          (h(0, 0, o, f), r(o / 2, 0, o / 2, f));
          break;
        case "table":
          h(0, 0, o, f);
          break;
        case "chair":
          (h(0, 0, o, f), h(0, 0, o, 0.08));
          break;
        case "tv":
          (h(0, 0, o, 0.14),
            r(o / 2, 0.14, o / 2, f - 0.05),
            r(o * 0.3, f - 0.05, o * 0.7, f - 0.05),
            (t.fillStyle = "#9c9fa4"),
            (t.font = "7px Inter,sans-serif"),
            (t.textAlign = "center"),
            t.fillText("TV", (o * i) / 2, f * i + 9));
          break;
        case "shower":
          (h(0, 0, o, f),
            r(0, 0, o, f),
            r(o, 0, 0, f),
            s(o / 2, f / 2, 0.04, 0.04));
          break;
        case "wc":
          (h(0, 0, o, 0.2), s(o / 2, f * 0.6, o * 0.43, f * 0.36));
          break;
        case "sink":
          (h(0, 0, o, f), s(o / 2, f / 2, o * 0.35, f * 0.3));
          break;
        case "stall":
          (r(0, 0, 0, f),
            r(o, 0, o, f),
            r(0, u.back === "north" ? 0 : f, o, u.back === "north" ? 0 : f),
            (t.fillStyle = "#92969b"),
            (t.font = `${Math.max(7, Math.min(10, i * 0.45))}px Inter,sans-serif`),
            (t.textAlign = "center"),
            t.fillText(u.label ?? "", (o * i) / 2, (f * i) / 2));
          break;
        case "stairs":
          h(0, 0, o, f, !1);
          for (let m = 1; m < 8; m++) r(0, (m * f) / 8, o, (m * f) / 8);
          ((t.strokeStyle = "#8c939b"), (t.lineWidth = 1.5));
          for (let [m, g, S] of [
            [o * 0.3, f - 0.15, 0.15],
            [o * 0.7, 0.15, f - 0.15],
          ]) {
            r(m, g, m, S);
            let T = Math.sign(S - g);
            (r(m, S, m - 0.16, S - T * 0.2), r(m, S, m + 0.16, S - T * 0.2));
          }
          break;
      }
      t.restore();
    }
    (n.role === "parking" &&
      n.depth >= 16 &&
      (t.setLineDash([5, 5]),
      t.beginPath(),
      t.moveTo(l(n.x + 0.7), a(n.y + 8)),
      t.lineTo(l(n.x + n.width - 0.7), a(n.y + 8)),
      t.stroke(),
      t.setLineDash([]),
      (t.fillStyle = "#8c939b"),
      (t.font = "9px Inter,sans-serif"),
      (t.textAlign = "left"),
      t.fillText("Allée 6 m", l(n.x + 0.7), a(n.y + 9.8))),
      t.restore());
  }
  var Et = Pt(He(), 1),
    K1 = ["#ffffff", "#f8f8f8", "#fbfbfb", "#ffffff", "#f9f9f9", "#f0f0f0"],
    Li = (t, e, n) => Math.max(e, Math.min(n, t));
  function Jb(t, e, n = 0) {
    return !t.building.walls
      .filter((l) => R(l) === n)
      .some((l) =>
        l.start.x === l.end.x
          ? Math.abs(e.x - l.start.x) < 0.1 &&
            e.y >= Math.min(l.start.y, l.end.y) &&
            e.y <= Math.max(l.start.y, l.end.y)
          : Math.abs(e.y - l.start.y) < 0.1 &&
            e.x >= Math.min(l.start.x, l.end.x) &&
            e.x <= Math.max(l.start.x, l.end.x),
      );
  }
  var J1 = (t, e) => ({
    ...t,
    building: {
      ...t.building,
      rooms: t.building.rooms.filter((n) => R(n) === e),
      walls: t.building.walls.filter((n) => R(n) === e),
      openings: t.building.openings.filter((n) => R(n) === e),
    },
    fans: t.fans.filter((n) => R(n) === e),
    fires: t.fires.filter((n) => R(n) === e),
  });
  function $1(t) {
    let e = (0, Wt.useRef)(null),
      n = (0, Wt.useRef)(null),
      l = (0, Wt.useRef)(t);
    l.current = t;
    let [a, i] = (0, Wt.useState)({ w: 600, h: 520 }),
      [u, o] = (0, Wt.useState)(1),
      [f, h] = (0, Wt.useState)({ x: 0, y: 0 }),
      [r, s] = (0, Wt.useState)(""),
      m = (0, Wt.useRef)(null),
      g = t.scenario.building.rooms.filter((x) => R(x) === t.floor);
    (0, Wt.useEffect)(() => {
      (o(1), h({ x: 0, y: 0 }));
    }, [t.floor, t.scenario.building.name]);
    let S = Math.min(...g.map((x) => x.x)) - 2.5,
      T = Math.max(...g.map((x) => x.x + x.width)) + 2.5,
      C = Math.min(...g.map((x) => x.y)) - 2,
      v = Math.max(...g.map((x) => x.y + x.depth)) + 3.5,
      c = Math.min((a.w - 64) / (T - S), (a.h - 62) / (v - C)) * u,
      p = {
        x: a.w / 2 - ((S + T) / 2) * c + f.x,
        y: a.h / 2 - ((C + v) / 2) * c + f.y,
      },
      b = (0, Wt.useRef)({ size: a, scale: c, offset: p });
    ((b.current = { size: a, scale: c, offset: p }),
      (0, Wt.useEffect)(() => {
        let x = n.current,
          A = new ResizeObserver((E) =>
            i({ w: E[0].contentRect.width, h: E[0].contentRect.height }),
          );
        return (A.observe(x), t.onCanvas(e.current), () => A.disconnect());
      }, []),
      (0, Wt.useEffect)(() => {
        let x = 0,
          A = -1,
          E = (_) => {
            (_ - A > 32 && ($b(e.current, l.current, b.current), (A = _)),
              (x = requestAnimationFrame(E)));
          };
        return ((x = requestAnimationFrame(E)), () => cancelAnimationFrame(x));
      }, []));
    let z = (x) => {
        let A = e.current.getBoundingClientRect();
        return {
          x: (x.clientX - A.left - p.x) / c,
          y: (x.clientY - A.top - p.y) / c,
        };
      },
      w = (x) => {
        let A = J1(t.scenario, t.floor);
        for (let U of t.scenario.fans)
          if (
            U.duct &&
            U.duct.floor === t.floor &&
            Math.hypot(x.x - U.duct.outlet.x, x.y - U.duct.outlet.y) < 14 / c
          )
            return { type: "duct", id: U.id };
        for (let U of A.fans)
          if (Math.hypot(x.x - U.position.x, x.y - U.position.y) < 20 / c)
            return { type: "fan", id: U.id };
        for (let U of A.fires)
          if (Math.hypot(x.x - U.position.x, x.y - U.position.y) < 20 / c)
            return { type: "fire", id: U.id };
        let E = A.building.openings.find(
          (U) =>
            Math.hypot(x.x - qo(U).x, x.y - qo(U).y) <
            Math.max(U.width / 2, 13 / c),
        );
        if (E) return { type: "opening", id: E.id };
        let _ = jt(A, x, t.floor);
        return _ ? { type: "room", id: _.id } : null;
      },
      O = (x, A, E) => {
        let _ = structuredClone(t.scenario),
          U = { x: Math.round(A.x * 10) / 10, y: Math.round(A.y * 10) / 10 };
        if (x === "duct") {
          let q =
            _.fans.find((X) => X.id === (E ?? t.selected.id)) ?? _.fans[0];
          if (!q || !jt(_, U, t.floor)) return;
          ((q.duct = {
            ...(q.duct ?? { length: 10, bendLoss: 2 }),
            outlet: U,
            floor: t.floor,
          }),
            zn(q),
            t.onSelect({ type: "fan", id: q.id }));
        } else if (x === "fire") {
          let q = jt(_, U, t.floor);
          if (!q) return;
          let X = _.fires.find((k) => k.id === E);
          if (!X) {
            if (_.fires.length >= 20) return;
            ((X = D1(_, U, q.id, t.floor)), _.fires.push(X));
          }
          ((X.position = U),
            (X.roomId = q.id),
            (X.floor = t.floor),
            t.onSelect({ type: x, id: X.id }));
        } else {
          if (!Jb(_, U, t.floor)) return;
          let q = _.fans.find((X) => X.id === E);
          if (!q) {
            if (_.fans.length >= 20) return;
            ((q = Da(_, U, t.floor, t.addModel)), _.fans.push(q));
          }
          ((q.position = U),
            (q.floor = t.floor),
            t.onSelect({ type: x, id: q.id }));
        }
        t.onChange(_);
      };
    return (0, Et.jsxs)("div", {
      className: `plan-host tool-${t.tool}`,
      ref: n,
      children: [
        (0, Et.jsx)("canvas", {
          ref: e,
          "aria-label":
            "Plan interactif de l’appartement : cliquer sur un ouvrant pour l’ouvrir ou le fermer, déplacer le foyer et le ventilateur par glisser-déposer",
          role: "img",
          onPointerDown: (x) => {
            x.currentTarget.setPointerCapture(x.pointerId);
            let A = z(x),
              E = w(A);
            if (t.tool === "stop") {
              if (E?.type === "opening") {
                let _ = structuredClone(t.scenario),
                  U = _.building.openings.find((q) => q.id === E.id);
                U.kind === "door" &&
                  ((U.smokeStop = U.smokeStop ?? 0.75),
                  t.onChange(_),
                  t.onSelect(E));
              }
              return;
            }
            if (t.tool === "pan" || x.button === 1) {
              m.current = {
                start: { x: x.clientX, y: x.clientY },
                pan: f,
                moved: !1,
              };
              return;
            }
            if (t.tool === "fire" || t.tool === "fan" || t.tool === "duct") {
              O(t.tool, A);
              return;
            }
            (E && t.onSelect(E),
              (m.current = {
                start: { x: x.clientX, y: x.clientY },
                pan: f,
                moved: !1,
                id: E?.id,
                item:
                  E?.type === "fan" || E?.type === "fire" || E?.type === "duct"
                    ? E.type
                    : void 0,
              }));
          },
          onPointerMove: (x) => {
            let A = z(x),
              E = m.current;
            if (E) {
              let _ = x.clientX - E.start.x,
                U = x.clientY - E.start.y;
              (Math.hypot(_, U) > 4 && (E.moved = !0),
                E.moved && (t.tool === "pan" || x.buttons === 4)
                  ? h({ x: E.pan.x + _, y: E.pan.y + U })
                  : E.moved && E.item && O(E.item, A, E.id));
            } else {
              let _ = w(A);
              s(
                _?.type === "opening"
                  ? t.scenario.building.openings.find((U) => U.id === _.id).name
                  : _?.type === "fire"
                    ? "Déplacer le foyer"
                    : _?.type === "fan"
                      ? "Déplacer le ventilateur"
                      : "",
              );
            }
          },
          onPointerUp: (x) => {
            let A = m.current;
            if (A && !A.moved && t.tool === "select" && !A.item) {
              let E = w(z(x));
              if (E?.type === "opening") {
                let _ = structuredClone(t.scenario),
                  U = _.building.openings.find((q) => q.id === E.id);
                ((U.fraction = U.fraction > 0 ? 0 : 1), t.onChange(_));
              }
            }
            m.current = null;
          },
          onPointerCancel: () => {
            m.current = null;
          },
          onPointerLeave: () => s(""),
          onWheel: (x) => {
            let A = Li(u * (x.deltaY < 0 ? 1.12 : 0.89), 0.55, 3),
              E = A / u,
              _ = x.currentTarget.getBoundingClientRect(),
              U = x.clientX - _.left - a.w / 2,
              q = x.clientY - _.top - a.h / 2;
            (h({ x: U - (U - f.x) * E, y: q - (q - f.y) * E }), o(A));
          },
        }),
        (0, Et.jsxs)("div", {
          className: "plan-label",
          children: [
            (0, Et.jsx)("span", { className: "live-dot" }),
            " ",
            Xt(t.floor),
            " ",
            (0, Et.jsx)("span", { className: "level-divider" }),
            new Set(g.map((x) => x.height)).size === 1
              ? `HSP ${g[0].height.toLocaleString("fr-CH", { minimumFractionDigits: 2 })} m`
              : "HAUTEURS VARIABLES",
          ],
        }),
        (0, Et.jsxs)("div", {
          className: "north",
          children: [
            (0, Et.jsx)("span", { children: "N" }),
            (0, Et.jsx)(G, { name: "compass", size: 24 }),
          ],
        }),
        (0, Et.jsxs)("div", {
          className: "zoom-controls",
          children: [
            (0, Et.jsx)("button", {
              "aria-label": "Réduire le zoom",
              onClick: () => o((x) => Li(x / 1.2, 0.55, 3)),
              children: (0, Et.jsx)(G, { name: "minus", size: 16 }),
            }),
            (0, Et.jsxs)("span", { children: [Math.round(u * 100), " %"] }),
            (0, Et.jsx)("button", {
              "aria-label": "Augmenter le zoom",
              onClick: () => o((x) => Li(x * 1.2, 0.55, 3)),
              children: (0, Et.jsx)(G, { name: "plus", size: 16 }),
            }),
            (0, Et.jsx)("i", {}),
            (0, Et.jsx)("button", {
              "aria-label": "Recentrer le plan",
              title: "Recentrer le plan",
              onClick: () => {
                (o(1), h({ x: 0, y: 0 }));
              },
              children: (0, Et.jsx)(G, { name: "fit", size: 16 }),
            }),
          ],
        }),
        (0, Et.jsx)("div", {
          className: "plan-hint",
          children:
            r ||
            (t.tool === "fire"
              ? "Cliquer dans une pièce pour placer le foyer"
              : t.tool === "fan"
                ? "Cliquer pour positionner le ventilateur"
                : t.tool === "pan"
                  ? "Glisser pour déplacer le plan"
                  : "Clic : ouvrant · Glisser : foyer ou ventilateur"),
        }),
      ],
    });
  }
  function $b(t, e, n) {
    let { state: l, selected: a } = e,
      i = J1(e.scenario, e.floor),
      { size: u, scale: o, offset: f } = n,
      h = Math.min(window.devicePixelRatio || 1, 2);
    (t.width !== Math.round(u.w * h) || t.height !== Math.round(u.h * h)) &&
      ((t.width = Math.round(u.w * h)),
      (t.height = Math.round(u.h * h)),
      (t.style.width = `${u.w}px`),
      (t.style.height = `${u.h}px`));
    let r = t.getContext("2d");
    (r.setTransform(h, 0, 0, h, 0, 0),
      (r.fillStyle = "#f3f3f3"),
      r.fillRect(0, 0, u.w, u.h));
    let s = (c) => f.x + c * o,
      m = (c) => f.y + c * o;
    if (e.grid) {
      r.fillStyle = "#dbdbdb";
      let c = o / 2;
      for (let p = f.x % c; p < u.w; p += c)
        for (let b = f.y % c; b < u.h; b += c) r.fillRect(p, b, 1, 1);
    }
    let g = (c, p, b, z = 2) => {
      let w = Math.atan2(p.y - c.y, p.x - c.x);
      ((r.strokeStyle = b),
        (r.fillStyle = b),
        (r.lineWidth = z),
        (r.lineCap = "round"),
        r.beginPath(),
        r.moveTo(c.x, c.y),
        r.lineTo(p.x, p.y),
        r.stroke(),
        r.beginPath(),
        r.moveTo(p.x, p.y),
        r.lineTo(p.x - 7 * Math.cos(w - 0.5), p.y - 7 * Math.sin(w - 0.5)),
        r.lineTo(p.x - 7 * Math.cos(w + 0.5), p.y - 7 * Math.sin(w + 0.5)),
        r.closePath(),
        r.fill());
    };
    for (let c = 0; c < i.building.rooms.length; c++) {
      let p = i.building.rooms[c];
      ((r.shadowColor = "#0b0b0e0d"),
        (r.shadowBlur = 16),
        (r.shadowOffsetY = 5),
        (r.fillStyle = K1[c % K1.length]),
        r.fillRect(s(p.x), m(p.y), p.width * o, p.depth * o),
        (r.shadowBlur = 0),
        (r.shadowOffsetY = 0));
    }
    for (let c of i.building.rooms) {
      k1(r, e.scenario, c, s, m, o);
      let p = l.rooms[c.id];
      if (e.smoke && p && p.massG > 1e-6) {
        let U = 1 - Math.exp(-p.concentration / 0.15);
        (r.save(),
          r.beginPath(),
          r.rect(s(c.x) + 4, m(c.y) + 4, c.width * o - 8, c.depth * o - 8),
          r.clip(),
          (r.fillStyle = `rgba(80,80,84,${U * 0.35})`),
          r.fillRect(s(c.x), m(c.y), c.width * o, c.depth * o));
        for (let q = 0; q < 9; q++) {
          let X = q * 2.399 + c.x,
            k = s(c.x + c.width * (0.5 + 0.4 * Math.sin(X + l.time * 0.03))),
            L = m(
              c.y + c.depth * (0.5 + 0.4 * Math.cos(X * 1.3 + l.time * 0.02)),
            ),
            et = Math.max(c.width, c.depth) * o * 0.6,
            It = r.createRadialGradient(k, L, 0, k, L, et);
          (It.addColorStop(0, `rgba(66,66,70,${U * 0.18})`),
            It.addColorStop(1, "rgba(66,66,70,0)"),
            (r.fillStyle = It),
            r.fillRect(s(c.x), m(c.y), c.width * o, c.depth * o));
        }
        r.restore();
      }
      a.type === "room" &&
        a.id === c.id &&
        ((r.strokeStyle = "#da1b28"),
        (r.lineWidth = 1.5),
        r.setLineDash([4, 4]),
        r.strokeRect(
          s(c.x) + 8,
          m(c.y) + 8,
          c.width * o - 16,
          c.depth * o - 16,
        ),
        r.setLineDash([]));
      let b = Math.max(8, Math.min(c.width < 3 ? 11 : 13, o * 0.48));
      ((r.textAlign = "center"),
        (r.fillStyle = "#0b0b0e"),
        (r.font = `600 ${b}px Inter,system-ui`));
      let z =
          c.role === "stair" && c.name === "Cage d’escalier"
            ? "Escalier"
            : c.name,
        w = (U) => {
          let q = [];
          for (let X of U.split(" ")) {
            let k = q.length - 1;
            k >= 0 && r.measureText(q[k] + " " + X).width < c.width * o - 12
              ? (q[k] += " " + X)
              : q.push(X);
          }
          return q;
        },
        O = w(z),
        x = c.role !== "stair" && c.depth * o > 80 && c.width * o > 60,
        A = Ws(e.scenario, c),
        E = () => {
          let U =
              Math.max(...O.map((L) => r.measureText(L).width), x ? 48 : 0) / o,
            q =
              (b +
                (O.length - 1) * 14 +
                (x ? 19 + (p.concentration > 1e-4 ? 16 : 0) : 0)) /
              o;
          return [
            c.role === "parking"
              ? { x: c.x + c.width * 0.76, y: c.y + c.depth * 0.45 }
              : c.id === "kitchen"
                ? { x: c.x + c.width * 0.76, y: c.y + c.depth * 0.78 }
                : c.id === "bedroom"
                  ? { x: c.x + c.width * 0.78, y: c.y + c.depth * 0.5 }
                  : { x: c.x + c.width / 2, y: c.y + c.depth * 0.5 },
            ...[0.35, 0.6, 0.8, 0.2].flatMap((L) =>
              [0.5, 0.3, 0.7].map((et) => ({
                x: c.x + c.width * et,
                y: c.y + c.depth * L,
              })),
            ),
            ...[0.3, 0.4, 0.5, 0.6, 0.64, 0.7, 0.8, 0.9].flatMap((L) =>
              [0.5, 0.3, 0.7].map((et) => ({
                x: c.x + c.width * et,
                y: c.y + c.depth * L,
              })),
            ),
          ].find((L) => {
            let et = { x: L.x - U / 2, y: L.y - b / o, width: U, depth: q };
            return (
              et.x > c.x + 0.08 &&
              et.x + U < c.x + c.width - 0.08 &&
              et.y > c.y + 0.08 &&
              et.y + q < c.y + c.depth - 0.08 &&
              !A.some((It) => Gi(et, It))
            );
          });
        },
        _ = c.role === "stair" ? { x: c.x + c.width / 2, y: c.y - 0.45 } : E();
      (_ || ((x = !1), (_ = E())),
        !_ &&
          z.includes("Salle d’eau") &&
          ((O = w(z.replace("Salle d’eau", "Eau"))), (_ = E())),
        _ &&
          (O.forEach((U, q) => r.fillText(U, s(_.x), m(_.y) + q * 14)),
          x &&
            ((r.font = "10px Inter,system-ui"),
            (r.fillStyle = "#6d6d6e"),
            r.fillText(
              `${(c.width * c.depth).toLocaleString("fr-CH", { maximumFractionDigits: 1 })} m²`,
              s(_.x),
              m(_.y) + O.length * 15 + 2,
            ),
            p.concentration > 1e-4 &&
              ((r.fillStyle = "#545456"),
              (r.font = "600 9px Inter,system-ui"),
              r.fillText(
                `${p.concentration * 1e3 < 1 ? "<1" : Math.round(p.concentration * 1e3)} mg/m³`,
                s(_.x),
                m(_.y) + O.length * 15 + 18,
              )))));
    }
    for (let c of i.building.walls)
      ((r.strokeStyle = "#545456"),
        (r.lineWidth = Math.max(5, 0.16 * o)),
        (r.lineCap = "square"),
        r.beginPath(),
        r.moveTo(s(c.start.x), m(c.start.y)),
        r.lineTo(s(c.end.x), m(c.end.y)),
        r.stroke());
    for (let c of i.building.openings) {
      if (nl(c)) {
        let A = qo(c),
          E = s(A.x),
          _ = m(A.y),
          U = l.flows.find((et) => et.id === c.id),
          q = e.scenario.building.rooms.find((et) => et.id === c.a);
        if (c.kind === "vertical" && q?.role === "stair") {
          a.type === "opening" &&
            a.id === c.id &&
            ((r.strokeStyle = "#da1b28"),
            (r.lineWidth = 1),
            r.setLineDash([3, 3]),
            r.strokeRect(
              s(q.x + 0.2),
              m(q.y + 0.1),
              (q.width - 0.4) * o,
              Math.min(2.2, q.depth - 1.4) * o,
            ),
            r.setLineDash([]));
          continue;
        }
        if (c.kind === "vertical" && q?.role === "parking") {
          ((r.strokeStyle = "#a1a6ad"),
            (r.lineWidth = 1),
            r.setLineDash([4, 4]),
            r.strokeRect(
              E - (c.width * o) / 2,
              _ - o * 2.6,
              c.width * o,
              o * 5.2,
            ),
            r.setLineDash([]),
            g(
              { x: E - c.width * o * 0.25, y: _ + o * 2.1 },
              { x: E - c.width * o * 0.25, y: _ - o * 2.1 },
              "#9ba2aa",
              1,
            ),
            g(
              { x: E + c.width * o * 0.25, y: _ - o * 2.1 },
              { x: E + c.width * o * 0.25, y: _ + o * 2.1 },
              "#9ba2aa",
              1,
            ),
            (r.font = "9px Inter,sans-serif"),
            (r.fillStyle = "#6d6d6e"),
            (r.textAlign = "center"),
            r.fillText(`Rampe ${c.width} m`, E, _ - o * 2.75));
          continue;
        }
        let X = c.kind === "lightwell" && c.wallId,
          k = X ? (c.width * o) / 2 : 25,
          L = X ? o / 2 : 15;
        if (
          ((r.fillStyle = c.fraction > 0 ? "#eef4fb" : "#ededed"),
          (r.strokeStyle = a.id === c.id ? "#da1b28" : "#216ba5"),
          (r.lineWidth = 1.5),
          r.beginPath(),
          r.roundRect(E - k, _ - L, k * 2, L * 2, X ? 1 : 5),
          r.fill(),
          r.stroke(),
          X)
        ) {
          ((r.strokeStyle = "#bdc9d2"), (r.lineWidth = 0.7));
          for (let et = -0.3; et < 0.5; et += 0.2)
            (r.beginPath(),
              r.moveTo(E + o * et, _ - L),
              r.lineTo(E + o * et, _ + L),
              r.stroke());
        }
        ((r.fillStyle = "#216ba5"),
          (r.textAlign = "center"),
          (r.font = "600 9px Inter,sans-serif"),
          r.fillText(
            c.kind === "roof"
              ? "TOIT ↑"
              : c.kind === "lightwell"
                ? "SDL ↑"
                : "↕",
            E,
            X ? _ - L - 7 : _ + 3,
          ),
          e.flux &&
            U &&
            c.fraction > 0 &&
            ((r.font = "8px Inter,sans-serif"),
            r.fillText(
              `${Math.round((Math.abs(U.net) + U.exchange) * 3600)} m³/h`,
              E,
              X ? _ - L - 19 : _ + 27,
            )));
        continue;
      }
      let p = { x: -c.normal.y, y: c.normal.x },
        b = s(c.center.x),
        z = m(c.center.y),
        w = (c.width * o) / 2;
      ((r.lineCap = "butt"),
        (r.lineWidth = Math.max(9, 0.26 * o)),
        (r.strokeStyle = "#f3f3f3"),
        r.beginPath(),
        r.moveTo(b - p.x * w, z - p.y * w),
        r.lineTo(b + p.x * w, z + p.y * w),
        r.stroke(),
        (r.lineWidth = c.kind === "window" ? 4 : 3),
        (r.strokeStyle =
          c.fraction > 0
            ? "#216ba5"
            : c.kind === "window"
              ? "#9babb8"
              : "#77777a"));
      let O = c.fraction * w;
      if (
        (c.fraction < 1 &&
          (r.beginPath(),
          r.moveTo(b - p.x * w, z - p.y * w),
          r.lineTo(b - p.x * O, z - p.y * O),
          r.moveTo(b + p.x * O, z + p.y * O),
          r.lineTo(b + p.x * w, z + p.y * w),
          r.stroke()),
        c.kind === "door" && c.fraction > 0)
      ) {
        let A = b - p.x * w,
          E = z - p.y * w,
          _ = (c.fraction * Math.PI) / 2,
          U = p.x * Math.cos(_) - c.normal.x * Math.sin(_),
          q = p.y * Math.cos(_) - c.normal.y * Math.sin(_);
        ((r.strokeStyle = "#c6c6c6"), (r.lineWidth = 1));
        let X = Math.atan2(p.y, p.x);
        (r.beginPath(),
          r.arc(A, E, w * 2, X, X + _),
          r.stroke(),
          (r.strokeStyle = "#216ba5"),
          (r.lineWidth = 2),
          r.beginPath(),
          r.moveTo(A, E),
          r.lineTo(A + U * 2 * w, E + q * 2 * w),
          r.stroke());
      }
      if (c.kind === "window") {
        ((r.strokeStyle = c.fraction > 0 ? "#216ba5" : "#9babb8"),
          (r.lineWidth = 1));
        for (let A of [-4, 4])
          (r.beginPath(),
            r.moveTo(
              b - p.x * w + c.normal.x * A,
              z - p.y * w + c.normal.y * A,
            ),
            r.lineTo(
              b + p.x * w + c.normal.x * A,
              z + p.y * w + c.normal.y * A,
            ),
            r.stroke());
      }
      (a.type === "opening" &&
        a.id === c.id &&
        ((r.strokeStyle = "#da1b28"),
        (r.lineWidth = 1.5),
        r.setLineDash([3, 3]),
        r.strokeRect(
          b - Math.abs(p.x * w) - 9,
          z - Math.abs(p.y * w) - 9,
          Math.abs(p.x * w) * 2 + 18,
          Math.abs(p.y * w) * 2 + 18,
        ),
        r.setLineDash([])),
        c.smokeStop !== void 0 &&
          ((r.fillStyle = "#fff"),
          r.fillRect(b - 18, z - 10, 36, 20),
          (r.strokeStyle = "#da1b28"),
          (r.lineWidth = 2),
          r.strokeRect(b - 18, z - 10, 36, 20),
          (r.fillStyle = "#da1b28"),
          (r.font = "600 9px Inter, sans-serif"),
          (r.textAlign = "center"),
          r.fillText(`S${Math.round(c.smokeStop * 100)}%`, b, z + 3)));
      let x = l.flows.find((A) => A.id === c.id);
      if (e.flux && x && Math.abs(x.net) > 0.005) {
        let A = Math.sign(x.net),
          E = Li(Math.abs(x.net) * 12, 16, 32);
        g(
          { x: b - c.normal.x * A * E, y: z - c.normal.y * A * E },
          { x: b + c.normal.x * A * E, y: z + c.normal.y * A * E },
          (x.b === null && A > 0) || (x.a === null && A < 0)
            ? "#da1b28"
            : "#216ba5",
          Li(Math.abs(x.net), 1.5, 3.5),
        );
      } else if (e.flux && x && x.exchange > 0.005)
        for (let A of [-1, 1])
          g(
            {
              x: b - c.normal.x * A * 12 + p.x * A * 4,
              y: z - c.normal.y * A * 12 + p.y * A * 4,
            },
            {
              x: b + c.normal.x * A * 12 + p.x * A * 4,
              y: z + c.normal.y * A * 12 + p.y * A * 4,
            },
            "#768e9d",
            1.5,
          );
    }
    for (let c of i.fans) {
      let p = s(c.position.x),
        b = m(c.position.y),
        z = c.active ? "#216ba5" : "#9d9d9f";
      if (c.active && e.flux && !c.duct) {
        (r.beginPath(), r.moveTo(p, b));
        for (let O = 0; O <= 24; O++) {
          let x = Ra(c.angle - c.cone / 2 + (O / 24) * c.cone),
            A = 0.15;
          for (
            ;
            A < 3 &&
            ks(
              i,
              c.position,
              { x: c.position.x + x.x * A, y: c.position.y + x.y * A },
              e.floor,
            );
            A += 0.08
          );
          r.lineTo(
            s(c.position.x + x.x * (A - 0.08)),
            m(c.position.y + x.y * (A - 0.08)),
          );
        }
        (r.closePath(), (r.fillStyle = "#216ba518"), r.fill());
        let w = Ra(c.angle);
        g(
          { x: p + w.x * 23, y: b + w.y * 23 },
          { x: p + w.x * 51, y: b + w.y * 51 },
          z,
        );
      }
      ((r.fillStyle = "#ffffff"),
        (r.strokeStyle = z),
        (r.lineWidth = 2),
        r.beginPath(),
        r.arc(p, b, 16, 0, Math.PI * 2),
        r.fill(),
        r.stroke());
      for (let w = 0; w < 3; w++) {
        let O = (w * Math.PI * 2) / 3 + (c.active ? l.time * 2 : 0);
        (r.beginPath(),
          r.moveTo(p, b),
          r.bezierCurveTo(
            p + Math.cos(O) * 14,
            b + Math.sin(O) * 14,
            p + Math.cos(O + 1) * 14,
            b + Math.sin(O + 1) * 14,
            p + Math.cos(O + 0.7) * 4,
            b + Math.sin(O + 0.7) * 4,
          ),
          r.closePath(),
          (r.fillStyle = z),
          r.fill());
      }
      (a.type === "fan" &&
        a.id === c.id &&
        (r.setLineDash([3, 4]),
        (r.strokeStyle = z),
        (r.lineWidth = 1),
        r.beginPath(),
        r.arc(p, b, 23, 0, Math.PI * 2),
        r.stroke(),
        r.setLineDash([])),
        (r.textAlign = "center"),
        (r.font = "600 10px Inter, system-ui"),
        (r.fillStyle = z),
        r.fillText(
          `V${e.scenario.fans.findIndex((w) => w.id === c.id) + 1}`,
          p,
          b + 33,
        ));
    }
    for (let c of e.scenario.fans)
      if (c.duct && c.duct.floor === e.floor) {
        let p = c.duct,
          b = s(p.outlet.x),
          z = m(p.outlet.y);
        ((r.strokeStyle = "#216ba5"),
          (r.lineWidth = 5),
          r.setLineDash([6, 4]),
          R(c) === e.floor &&
            (r.beginPath(),
            r.moveTo(s(c.position.x), m(c.position.y)),
            r.lineTo(b, z),
            r.stroke()),
          r.setLineDash([]),
          (r.fillStyle = "#fff"),
          r.beginPath(),
          r.arc(b, z, 10, 0, Math.PI * 2),
          r.fill(),
          r.stroke(),
          (r.fillStyle = "#216ba5"),
          (r.font = "10px Inter, sans-serif"),
          (r.textAlign = "center"),
          r.fillText(
            `G${e.scenario.fans.findIndex((w) => w.id === c.id) + 1} · ${nn(c) ? Math.round(nn(c) * 1e3) + " mm" : "Ø ?"}`,
            b,
            z + 24,
          ));
      }
    for (let c of i.fires) {
      let p = s(c.position.x),
        b = m(c.position.y),
        z = c.active && l.time >= c.delay;
      ((r.fillStyle = z ? "#dc794b17" : "#9b9f9815"),
        r.beginPath(),
        r.arc(p, b, 26, 0, Math.PI * 2),
        r.fill(),
        r.save(),
        r.translate(p - 12, b - 13),
        r.beginPath(),
        r.moveTo(13, 0),
        r.bezierCurveTo(18, 9, 9, 10, 13, 17),
        r.bezierCurveTo(17, 15, 17, 11, 17, 10),
        r.bezierCurveTo(28, 22, 20, 29, 12, 28),
        r.bezierCurveTo(0, 28, 0, 18, 6, 12),
        r.bezierCurveTo(10, 8, 12, 4, 13, 0),
        (r.fillStyle = z ? "#dd713f" : "#9d9d9f"),
        r.fill(),
        z &&
          (r.beginPath(),
          r.moveTo(12, 16),
          r.bezierCurveTo(5, 24, 10, 29, 15, 25),
          r.bezierCurveTo(19, 23, 14, 20, 12, 16),
          (r.fillStyle = "#ffd58a"),
          r.fill()),
        r.restore(),
        a.type === "fire" &&
          a.id === c.id &&
          ((r.strokeStyle = "#da1b28"),
          (r.lineWidth = 1),
          r.setLineDash([3, 4]),
          r.beginPath(),
          r.arc(p, b, 28, 0, Math.PI * 2),
          r.stroke(),
          r.setLineDash([])));
    }
    let S = 2 * o < 85 ? 2 : o < 85 ? 1 : 0.5,
      T = S * o,
      C = u.w - 30 - T,
      v = u.h - 35;
    ((r.strokeStyle = "#858586"),
      (r.lineWidth = 1),
      r.beginPath(),
      r.moveTo(C, v - 4),
      r.lineTo(C, v),
      r.lineTo(C + T, v),
      r.lineTo(C + T, v - 4),
      r.stroke(),
      (r.fillStyle = "#6d6d6e"),
      (r.font = "10px Inter, system-ui"),
      (r.textAlign = "center"),
      r.fillText(`${S.toLocaleString("fr-CH")} m`, C + T / 2, v - 8));
  }
  var d = Pt(He(), 1),
    yt = (t, e = 0) =>
      t.toLocaleString("fr-CH", {
        maximumFractionDigits: e,
        minimumFractionDigits: e,
      }),
    Bo = (t) =>
      `${Math.floor(t / 60)
        .toString()
        .padStart(2, "0")}:${Math.floor(t % 60)
        .toString()
        .padStart(2, "0")}`,
    I1 = "ecasmoke-scenario-v1";
  function Fb() {
    try {
      let t =
        localStorage.getItem(I1) ?? localStorage.getItem("aeris-scenario-v1");
      if (t) return Ho(t);
    } catch {}
    return Yi[0].create();
  }
  function F1(t, e, n = "application/json") {
    let l = URL.createObjectURL(new Blob([e], { type: n })),
      a = document.createElement("a");
    ((a.href = l),
      (a.download = t),
      a.click(),
      setTimeout(() => URL.revokeObjectURL(l), 5e3));
  }
  function ll({
    label: t,
    value: e,
    min: n,
    max: l,
    step: a = 1,
    unit: i = "",
    onChange: u,
  }) {
    let o = String(a).split(".")[1]?.length ?? 0;
    return (0, d.jsxs)("label", {
      className: "range-field",
      children: [
        (0, d.jsxs)("span", {
          children: [
            t,
            (0, d.jsxs)("strong", {
              children: [yt(e, o), " ", (0, d.jsx)("small", { children: i })],
            }),
          ],
        }),
        (0, d.jsx)("input", {
          "aria-label": t,
          type: "range",
          min: n,
          max: l,
          step: a,
          value: e,
          onChange: (f) => u(Number(f.target.value)),
        }),
      ],
    });
  }
  function Vi({
    label: t,
    value: e,
    min: n,
    max: l,
    step: a = 1,
    unit: i,
    onChange: u,
  }) {
    let [o, f] = (0, tt.useState)(String(e));
    return (
      (0, tt.useEffect)(() => f(String(e)), [e]),
      (0, d.jsxs)("label", {
        className: "number-field",
        children: [
          (0, d.jsx)("span", { children: t }),
          (0, d.jsxs)("div", {
            children: [
              (0, d.jsx)("input", {
                "aria-label": t,
                type: "number",
                value: o,
                min: n,
                max: l,
                step: a,
                onChange: (h) => {
                  f(h.target.value);
                  let r = Number(h.target.value);
                  h.target.value !== "" &&
                    Number.isFinite(r) &&
                    r >= n &&
                    r <= l &&
                    u(r);
                },
                onBlur: () => f(String(e)),
                onKeyDown: (h) => {
                  h.key === "Enter" && h.currentTarget.blur();
                },
              }),
              i && (0, d.jsx)("small", { children: i }),
            ],
          }),
        ],
      })
    );
  }
  function W1({ checked: t, onChange: e, label: n }) {
    return (0, d.jsx)("button", {
      className: `switch ${t ? "on" : ""}`,
      role: "switch",
      "aria-checked": t,
      "aria-label": n,
      onClick: e,
      children: (0, d.jsx)("span", {}),
    });
  }
  function P1() {
    let [t, e] = (0, tt.useState)(Fb),
      n = (0, tt.useRef)(null);
    n.current || (n.current = new ji(t));
    let l = (0, tt.useRef)(tn(t)),
      [a, i] = (0, tt.useState)(() => n.current.snapshot()),
      [u, o] = (0, tt.useState)(!1),
      [f, h] = (0, tt.useState)(1),
      [r, s] = (0, tt.useState)("select"),
      [m, g] = (0, tt.useState)({
        type: t.fans.length ? "fan" : "room",
        id: t.fans[0]?.id ?? t.building.rooms[0].id,
      }),
      [S, T] = (0, tt.useState)(Math.min(...t.building.rooms.map(R))),
      [C, v] = (0, tt.useState)("apartment"),
      [c, p] = (0, tt.useState)("batfan"),
      [b, z] = (0, tt.useState)(new Set(t.building.rooms.map(R)).size > 1),
      [w, O] = (0, tt.useState)(!0),
      [x, A] = (0, tt.useState)(!0),
      [E, _] = (0, tt.useState)(!0),
      [U, q] = (0, tt.useState)(null),
      [X, k] = (0, tt.useState)("use"),
      [L, et] = (0, tt.useState)(""),
      [It, nh] = (0, tt.useState)(!1),
      [qe, Ps] = (0, tt.useState)([{ time: 0, c: 0 }]),
      Yo = (0, tt.useRef)(null),
      tf = (0, tt.useRef)(null),
      an = (y, M = !1) => {
        (et(y), nh(M));
      };
    ((0, tt.useEffect)(() => {
      if (!L) return;
      let y = setTimeout(() => et(""), 6e3);
      return () => clearTimeout(y);
    }, [L]),
      (0, tt.useEffect)(() => {
        if (!u) return;
        let y = 0,
          M = performance.now(),
          H = 0,
          xt = 0,
          il = (En) => {
            ((H += Math.min(0.25, (En - M) / 1e3) * f), (M = En));
            let Go = Math.floor((H + 1e-10) / 0.1);
            if (
              (Go > 0 && (n.current.step(Go), (H -= Go * 0.1)), En - xt > 100)
            ) {
              let Zi = n.current.snapshot();
              (i(Zi),
                (xt = En),
                Ps((ki) =>
                  Zi.time - ki[ki.length - 1].time >= 1 - 1e-8
                    ? [
                        ...ki.slice(-1199),
                        {
                          time: Zi.time,
                          c:
                            Math.max(
                              ...Object.values(Zi.rooms).map(
                                (sh) => sh.concentration,
                              ),
                            ) * 1e3,
                        },
                      ]
                    : ki,
                ));
            }
            y = requestAnimationFrame(il);
          };
        return ((y = requestAnimationFrame(il)), () => cancelAnimationFrame(y));
      }, [u, f]),
      (0, tt.useEffect)(() => {
        let y = (M) => {
          if (M.key === "Escape") {
            (q(null), s("select"));
            return;
          }
          if (
            ["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(
              M.target.tagName,
            ) ||
            U
          )
            return;
          M.code === "Space" && (M.preventDefault(), o((xt) => !xt));
          let H = {
            v: "select",
            f: "fire",
            g: "fan",
            h: "pan",
            d: "duct",
            s: "stop",
          };
          H[M.key.toLowerCase()] && s(H[M.key.toLowerCase()]);
        };
        return (
          window.addEventListener("keydown", y),
          () => window.removeEventListener("keydown", y)
        );
      }, [U]));
    let ef = (y) => {
        (n.current.configure(y), e(y), i(n.current.snapshot()));
      },
      ht = (y) => {
        let M = tn(t);
        (y(M), ef(M));
      },
      Xi = (y = t) => {
        (z(new Set(y.building.rooms.map(R)).size > 1),
          o(!1),
          (n.current = new ji(y)),
          e(tn(y)),
          i(n.current.snapshot()),
          Ps([{ time: 0, c: 0 }]));
      },
      W = t.fans.find((y) => y.id === m.id) ?? t.fans[0] ?? Bi().fans[0],
      al = Qs(W),
      Qt = t.fires.find((y) => y.id === m.id) ?? t.fires[0] ?? Bi().fires[0],
      nf = [...new Set(t.building.rooms.map(R))].sort((y, M) => y - M),
      lf = (y) => {
        let M = Yi.find((H) => H.id === y).create();
        (v(y),
          (l.current = tn(M)),
          Xi(M),
          T(Math.min(...M.building.rooms.map(R))),
          g({
            type: M.fans.length ? "fan" : "room",
            id: M.fans[0]?.id ?? M.building.rooms[0].id,
          }),
          s("select"));
      },
      af = () => {
        (ht((y) => {
          ((y.fans = y.fans.filter((M) => M.id !== m.id)),
            (y.fires = y.fires.filter((M) => M.id !== m.id)));
        }),
          g({ type: "room", id: t.building.rooms.find((y) => R(y) === S).id }));
      },
      I = t.building.openings.find((y) => y.id === m.id),
      Be = t.building.rooms.find((y) => y.id === m.id),
      jo = a.captures.find((y) => y.fanId === W.id),
      Qi = t.building.openings.find((y) => y.id === jo?.openingId),
      lh = a.flows.find((y) => y.id === jo?.openingId),
      ah =
        Math.max(...Object.values(a.rooms).map((y) => y.concentration)) * 1e3,
      ih =
        a.flows.reduce(
          (y, M) => y + (M.b === null ? M.ab : M.a === null ? M.ba : 0),
          0,
        ) * 3600,
      uh = () => {
        try {
          let y = X1(t);
          F1(`ECASMOKE-v${en}-scenario.json`, y);
          try {
            (localStorage.setItem(I1, y),
              an("Scénario exporté et conservé sur cet appareil."));
          } catch {
            an(
              "Scénario exporté en JSON. Le stockage du navigateur est indisponible.",
            );
          }
        } catch (y) {
          an(y.message, !0);
        }
      },
      oh = async (y) => {
        try {
          if (y.size > 1e6) throw new Error("Le fichier dépasse 1 Mo.");
          let M = Ho(await y.text());
          ((l.current = tn(M)),
            Xi(M),
            g({
              type: M.fans.length ? "fan" : "room",
              id: M.fans[0]?.id ?? M.building.rooms[0].id,
            }),
            T(Math.min(...M.building.rooms.map(R))),
            v(""),
            an(
              "Scénario chargé. Le temps et les fumées ont été remis à zéro.",
            ));
        } catch (M) {
          an(M.message, !0);
        }
      },
      ch = () => {
        if (!Yo.current) return;
        let y = Yo.current,
          M = document.createElement("canvas");
        ((M.width = y.width), (M.height = y.height + 92));
        let H = M.getContext("2d");
        ((H.fillStyle = "#ffffff"),
          H.fillRect(0, 0, M.width, M.height),
          H.drawImage(y, 0, 0),
          (H.fillStyle = "#0b0b0e"),
          (H.font = "600 16px Manrope, system-ui"),
          H.fillText(
            `ECASMOKE · ${t.building.name} · t = ${yt(a.time, 1)} s`,
            20,
            y.height + 30,
          ),
          (H.fillStyle = "#6d6d6e"),
          (H.font = "13px Inter, system-ui"),
          H.fillText(
            "Estimation pédagogique par volumes homogènes. Non utilisable pour une intervention réelle.",
            20,
            y.height + 58,
          ),
          M.toBlob((xt) => {
            if (!xt) return;
            let il = URL.createObjectURL(xt),
              En = document.createElement("a");
            ((En.href = il),
              (En.download = `ECASMOKE-v${en}-plan.png`),
              En.click(),
              setTimeout(() => URL.revokeObjectURL(il), 5e3));
          }, "image/png"),
          an("Image du plan exportée avec le temps et les limites du modèle."));
      },
      rh = () =>
        F1(
          `ECASMOKE-v${en}-mesures.json`,
          JSON.stringify(
            {
              applicationVersion: en,
              model: "ecasmoke-volumes-homogenes-v0.2",
              warning:
                "Estimations pédagogiques non validées pour une intervention réelle",
              scenario: t,
              snapshot: a,
              concentrationHistory: qe,
            },
            null,
            2,
          ),
        );
    return (0, d.jsxs)("div", {
      className: "app-shell",
      children: [
        (0, d.jsxs)("header", {
          className: "app-header",
          children: [
            (0, d.jsxs)("div", {
              className: "brand",
              "aria-label": "ECASMOKE — simulateur de ventilation",
              children: [
                (0, d.jsx)("span", {
                  className: "brand-mark",
                  children: (0, d.jsx)(G, { name: "wind", size: 29 }),
                }),
                (0, d.jsxs)("div", {
                  className: "brand-copy",
                  children: [
                    (0, d.jsxs)("strong", {
                      children: [
                        (0, d.jsx)("span", { children: "ECA" }),
                        "SMOKE",
                      ],
                    }),
                    (0, d.jsxs)("span", {
                      className: "brand-descriptor",
                      children: ["Simulateur de ventilation · v", en],
                    }),
                  ],
                }),
              ],
            }),
            (0, d.jsxs)("div", {
              className: "header-center",
              children: [
                (0, d.jsx)("span", { className: "prototype-dot" }),
                " v",
                en,
                " ",
                (0, d.jsx)("span", {
                  className: "header-separator",
                  children: "/",
                }),
                " FORMATION",
              ],
            }),
            (0, d.jsxs)("div", {
              className: "header-actions",
              children: [
                (0, d.jsxs)("span", {
                  className: "offline",
                  children: [(0, d.jsx)("span", {}), "100 % local"],
                }),
                (0, d.jsxs)("button", {
                  onClick: () => {
                    (k("use"), q("help"));
                  },
                  title: "Aide et limites du modèle",
                  children: [(0, d.jsx)(G, { name: "help" }), "Aide"],
                }),
              ],
            }),
          ],
        }),
        (0, d.jsxs)("div", {
          className: "project-bar",
          children: [
            (0, d.jsxs)("div", {
              className: "project-name",
              children: [
                (0, d.jsx)(G, { name: "building", size: 20 }),
                (0, d.jsxs)("div", {
                  children: [
                    (0, d.jsx)("h1", {
                      children: "Ventilation opérationnelle",
                    }),
                    (0, d.jsx)("span", {
                      children:
                        "Simulation pédagogique pour les sapeurs-pompiers",
                    }),
                  ],
                }),
              ],
            }),
            (0, d.jsxs)("div", {
              className: "project-actions",
              children: [
                (0, d.jsxs)("button", {
                  className: "button",
                  onClick: () => tf.current?.click(),
                  children: [
                    (0, d.jsx)(G, { name: "upload", size: 16 }),
                    "Charger",
                  ],
                }),
                (0, d.jsxs)("button", {
                  className: "button save-button",
                  onClick: uh,
                  children: [
                    (0, d.jsx)(G, { name: "save", size: 16 }),
                    "Enregistrer",
                  ],
                }),
                (0, d.jsx)("button", {
                  className: "button icon-only",
                  "aria-label": "Exporter l’image du plan",
                  title: "Exporter le plan en PNG",
                  onClick: ch,
                  children: (0, d.jsx)(G, { name: "image" }),
                }),
                (0, d.jsx)("input", {
                  ref: tf,
                  type: "file",
                  accept: ".json,application/json",
                  hidden: !0,
                  onChange: (y) => {
                    let M = y.target.files?.[0];
                    (M && oh(M), (y.target.value = ""));
                  },
                }),
              ],
            }),
          ],
        }),
        (0, d.jsxs)("div", {
          className: "workspace",
          children: [
            (0, d.jsxs)("aside", {
              className: "left-panel",
              children: [
                (0, d.jsxs)("div", {
                  className: "sidebar-heading",
                  children: [
                    "PRÉPARER LA SITUATION",
                    (0, d.jsx)("span", { children: "01" }),
                  ],
                }),
                (0, d.jsxs)("section", {
                  className: "library-section",
                  children: [
                    (0, d.jsxs)("label", {
                      children: [
                        "SCÉNARIOS PROGRESSIFS",
                        (0, d.jsxs)("select", {
                          "aria-label": "Scénario",
                          value: C,
                          onChange: (y) => lf(y.target.value),
                          children: [
                            (0, d.jsx)("option", {
                              value: "",
                              disabled: !0,
                              children: "Scénario importé",
                            }),
                            Yi.map((y) =>
                              (0, d.jsx)(
                                "option",
                                { value: y.id, children: y.title },
                                y.id,
                              ),
                            ),
                          ],
                        }),
                      ],
                    }),
                    (0, d.jsx)("p", { children: t.objective }),
                    (0, d.jsxs)("span", {
                      children: [
                        "Difficulté ",
                        t.difficulty ?? "libre",
                        " · Changer remet le temps à zéro",
                      ],
                    }),
                  ],
                }),
                (0, d.jsxs)("section", {
                  className: "building-section",
                  children: [
                    (0, d.jsxs)("div", {
                      className: "building-card",
                      children: [
                        (0, d.jsx)("div", {
                          className: "building-mini",
                          children: (0, d.jsx)(G, {
                            name: "building",
                            size: 27,
                          }),
                        }),
                        (0, d.jsxs)("div", {
                          children: [
                            (0, d.jsx)("strong", { children: t.building.name }),
                            (0, d.jsxs)("span", {
                              children: [
                                t.building.rooms.length,
                                " volumes · ",
                                yt(
                                  t.building.rooms.reduce(
                                    (y, M) => y + M.width * M.depth,
                                    0,
                                  ),
                                  0,
                                ),
                                " m²",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, d.jsxs)("label", {
                      className: "floor-badge",
                      children: [
                        (0, d.jsx)(G, { name: "layers", size: 14 }),
                        (0, d.jsx)("select", {
                          "aria-label": "Niveau affiché",
                          value: S,
                          onChange: (y) => T(Number(y.target.value)),
                          children: nf.map((y) =>
                            (0, d.jsx)(
                              "option",
                              { value: y, children: Xt(y) },
                              y,
                            ),
                          ),
                        }),
                        (0, d.jsxs)("small", {
                          children: [nf.length, " niveau(x)"],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, d.jsxs)("section", {
                  className: "tools-section",
                  children: [
                    (0, d.jsx)("h2", { children: "OUTILS DU PLAN" }),
                    (0, d.jsx)("div", {
                      className: "tool-grid",
                      children: [
                        ["select", "cursor", "Sélection", "V"],
                        ["fire", "fire", "+ Foyer", "F"],
                        ["fan", "fan", "+ Ventilateur", "G"],
                        ["duct", "wind", "Sortie gaine", "D"],
                        ["stop", "shield", "Stop-fumée", "S"],
                        ["pan", "hand", "Déplacer", "H"],
                      ].map(([y, M, H, xt]) =>
                        (0, d.jsxs)(
                          "button",
                          {
                            className: `tool-button ${r === y ? "active" : ""}`,
                            disabled: y === "duct" && t.fans.length === 0,
                            "aria-pressed": r === y,
                            onClick: () => s(y),
                            children: [
                              (0, d.jsx)(G, { name: M, size: 19 }),
                              (0, d.jsx)("span", { children: H }),
                              (0, d.jsx)("kbd", { children: xt }),
                            ],
                          },
                          y,
                        ),
                      ),
                    }),
                    (0, d.jsxs)("label", {
                      className: "add-model",
                      children: [
                        "Ventilateur à ajouter",
                        (0, d.jsx)("select", {
                          "aria-label": "Modèle à ajouter",
                          value: c,
                          onChange: (y) => p(y.target.value),
                          children: Dl.map((y) =>
                            (0, d.jsxs)(
                              "option",
                              {
                                value: y.id,
                                children: [
                                  y.name,
                                  " · ",
                                  yt(y.nominalM3H),
                                  " m³/h",
                                ],
                              },
                              y.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                    (0, d.jsx)("p", {
                      className: "tool-instructions",
                      children:
                        "Choisis + Foyer ou + Ventilateur puis clique sur le plan. Sélection : glisser pour déplacer. Maximum 20 de chaque type.",
                    }),
                  ],
                }),
                (0, d.jsxs)("section", {
                  className: "equipment-list",
                  children: [
                    (0, d.jsxs)("h2", {
                      children: [
                        "ÉQUIPEMENTS (",
                        t.fans.length,
                        " V / ",
                        t.fires.length,
                        " F)",
                      ],
                    }),
                    [
                      ...t.fans.map((y, M) => ({
                        type: "fan",
                        id: y.id,
                        floor: R(y),
                        name: `V${M + 1} · ${Dl.find((H) => H.id === y.model)?.name ?? "Personnalisé"}`,
                      })),
                      ...t.fires.map((y, M) => ({
                        type: "fire",
                        id: y.id,
                        floor: R(y),
                        name: `F${M + 1} · ${t.building.rooms.find((H) => H.id === y.roomId)?.name}`,
                      })),
                    ].map((y) =>
                      (0, d.jsxs)(
                        "button",
                        {
                          className: m.id === y.id ? "selected" : "",
                          onClick: () => {
                            (g({ type: y.type, id: y.id }),
                              T(y.floor),
                              s("select"));
                          },
                          children: [
                            (0, d.jsx)(G, {
                              name: y.type === "fan" ? "fan" : "fire",
                              size: 14,
                            }),
                            y.name,
                            (0, d.jsx)("small", { children: Xt(y.floor) }),
                          ],
                        },
                        y.id,
                      ),
                    ),
                  ],
                }),
                (0, d.jsxs)("section", {
                  className: "opening-section",
                  children: [
                    (0, d.jsxs)("div", {
                      className: "section-title",
                      children: [
                        (0, d.jsx)("h2", { children: "OUVRANTS" }),
                        (0, d.jsxs)("span", {
                          children: [
                            t.building.openings.filter((y) => y.fraction > 0)
                              .length,
                            "/",
                            t.building.openings.length,
                            " ouverts",
                          ],
                        }),
                      ],
                    }),
                    (0, d.jsx)("div", {
                      className: "opening-list",
                      children: t.building.openings
                        .filter((y) => R(y) === S)
                        .map((y) =>
                          (0, d.jsxs)(
                            "div",
                            {
                              className: `opening-row ${m.type === "opening" && m.id === y.id ? "selected" : ""}`,
                              children: [
                                (0, d.jsxs)("button", {
                                  className: "opening-select",
                                  onClick: () => {
                                    (g({ type: "opening", id: y.id }),
                                      s("select"));
                                  },
                                  title: `Régler : ${y.name}`,
                                  children: [
                                    (0, d.jsx)(G, {
                                      name:
                                        y.kind === "ramp"
                                          ? "arrow"
                                          : y.kind === "door"
                                            ? "door"
                                            : "window",
                                      size: 16,
                                    }),
                                    (0, d.jsx)("span", {
                                      children: y.name
                                        .replace("Porte de la ", "")
                                        .replace("Porte du ", "")
                                        .replace("Fenêtre de la ", "")
                                        .replace("Fenêtre du ", "")
                                        .replace("Porte d’entrée", "Entrée"),
                                    }),
                                  ],
                                }),
                                (0, d.jsx)("button", {
                                  className: `opening-state ${y.fraction > 0 ? "is-open" : ""}`,
                                  "aria-label": `${y.fraction > 0 ? "Fermer" : "Ouvrir"} : ${y.name}`,
                                  onClick: () =>
                                    ht((M) => {
                                      M.building.openings.find(
                                        (H) => H.id === y.id,
                                      ).fraction = y.fraction > 0 ? 0 : 1;
                                    }),
                                  children:
                                    y.fraction === 0
                                      ? "Fermé"
                                      : y.fraction === 1
                                        ? "Ouvert"
                                        : `${Math.round(y.fraction * 100)} %`,
                                }),
                              ],
                            },
                            y.id,
                          ),
                        ),
                    }),
                  ],
                }),
                (0, d.jsxs)("div", {
                  className: "left-bottom",
                  children: [
                    (0, d.jsxs)("button", {
                      className: "text-button",
                      onClick: () => {
                        ((l.current = tn(t)),
                          an(
                            "Configuration de départ mémorisée, sans fumée ni temps écoulé.",
                          ));
                      },
                      children: [
                        (0, d.jsx)(G, { name: "save", size: 15 }),
                        "Mémoriser le départ",
                      ],
                    }),
                    (0, d.jsxs)("button", {
                      className: "text-button",
                      onClick: () => {
                        (Xi(l.current),
                          T(Math.min(...l.current.building.rooms.map(R))),
                          g({
                            type: l.current.fans.length ? "fan" : "room",
                            id:
                              l.current.fans[0]?.id ??
                              l.current.building.rooms[0].id,
                          }),
                          an("Configuration de départ restaurée."));
                      },
                      children: [
                        (0, d.jsx)(G, { name: "reset", size: 15 }),
                        "Restaurer le départ",
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, d.jsxs)("main", {
              className: "main-panel",
              children: [
                (0, d.jsxs)("div", {
                  className: "plan-toolbar",
                  children: [
                    (0, d.jsxs)("div", {
                      children: [
                        (0, d.jsx)("span", {
                          className: "eyebrow",
                          children: "ESPACE DE SIMULATION",
                        }),
                        (0, d.jsxs)("h2", {
                          children: [
                            t.building.name,
                            (0, d.jsx)("span", { children: "Plan 2D" }),
                          ],
                        }),
                      ],
                    }),
                    (0, d.jsx)("button", {
                      className: "button",
                      "aria-pressed": b,
                      onClick: () => z((y) => !y),
                      children: "Coupe",
                    }),
                    (0, d.jsxs)("button", {
                      className: "button conditions-button",
                      onClick: () => q("environment"),
                      children: [
                        (0, d.jsx)(G, { name: "settings", size: 16 }),
                        "Conditions",
                      ],
                    }),
                  ],
                }),
                (0, d.jsxs)("div", {
                  className: `canvas-wrapper ${b ? "with-section" : ""}`,
                  children: [
                    (0, d.jsx)($1, {
                      scenario: t,
                      state: a,
                      selected: m,
                      tool: r,
                      floor: S,
                      addModel: c,
                      smoke: w,
                      flux: x,
                      grid: E,
                      onSelect: g,
                      onChange: ef,
                      onCanvas: (y) => {
                        Yo.current = y;
                      },
                    }),
                    b &&
                      (0, d.jsx)(Y1, {
                        scenario: t,
                        state: a,
                        floor: S,
                        onFloor: T,
                      }),
                  ],
                }),
                (0, d.jsxs)("div", {
                  className: "plan-legend",
                  children: [
                    (0, d.jsxs)("div", {
                      className: "legend-item",
                      children: [
                        (0, d.jsx)("span", { className: "legend-smoke" }),
                        "Concentration de fumée",
                      ],
                    }),
                    (0, d.jsxs)("div", {
                      className: "smoke-gradient",
                      children: [
                        (0, d.jsx)("span", { children: "Faible" }),
                        (0, d.jsx)("i", {}),
                        (0, d.jsx)("span", { children: "Forte" }),
                      ],
                    }),
                    (0, d.jsxs)("div", {
                      className: "legend-item air",
                      children: [
                        (0, d.jsx)(G, { name: "arrow", size: 16 }),
                        "Flux calculé",
                      ],
                    }),
                    (0, d.jsx)("span", {
                      className: "homogeneous",
                      children: "Volumes homogènes",
                    }),
                  ],
                }),
                (0, d.jsxs)("div", {
                  className: "simulation-controls",
                  children: [
                    (0, d.jsxs)("div", {
                      className: "transport-controls",
                      children: [
                        (0, d.jsxs)("button", {
                          className: `play-button ${u ? "is-running" : ""}`,
                          onClick: () => o((y) => !y),
                          children: [
                            (0, d.jsx)(G, {
                              name: u ? "pause" : "play",
                              size: 17,
                            }),
                            u ? "Pause" : a.time > 0 ? "Reprendre" : "Démarrer",
                          ],
                        }),
                        (0, d.jsx)("button", {
                          className: "reset-button",
                          "aria-label": "Réinitialiser le temps et les fumées",
                          title:
                            "Remettre le temps et les fumées à zéro, conserver les réglages",
                          onClick: () => Xi(),
                          children: (0, d.jsx)(G, { name: "reset", size: 19 }),
                        }),
                        (0, d.jsxs)("div", {
                          className: "time-display",
                          children: [
                            (0, d.jsx)("span", { children: Bo(a.time) }),
                            (0, d.jsx)("small", { children: "TEMPS SIMULÉ" }),
                          ],
                        }),
                        (0, d.jsxs)("label", {
                          className: "speed-control",
                          children: [
                            (0, d.jsx)("span", {
                              className: "sr-only",
                              children: "Vitesse du temps",
                            }),
                            (0, d.jsx)("select", {
                              "aria-label": "Vitesse du temps",
                              value: f,
                              onChange: (y) => h(Number(y.target.value)),
                              children: [0.5, 1, 2, 5, 10].map((y) =>
                                (0, d.jsxs)(
                                  "option",
                                  {
                                    value: y,
                                    children: [
                                      "×",
                                      y.toString().replace(".", ","),
                                    ],
                                  },
                                  y,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, d.jsxs)("div", {
                      className: "view-controls",
                      children: [
                        (0, d.jsxs)("button", {
                          className: w ? "enabled" : "",
                          "aria-pressed": w,
                          onClick: () => O((y) => !y),
                          children: [
                            (0, d.jsx)(G, { name: "cloud", size: 17 }),
                            (0, d.jsx)("span", { children: "Fumées" }),
                          ],
                        }),
                        (0, d.jsxs)("button", {
                          className: x ? "enabled" : "",
                          "aria-pressed": x,
                          onClick: () => A((y) => !y),
                          children: [
                            (0, d.jsx)(G, { name: "wind", size: 17 }),
                            (0, d.jsx)("span", { children: "Flux" }),
                          ],
                        }),
                        (0, d.jsx)("button", {
                          className: `grid-control ${E ? "enabled" : ""}`,
                          "aria-pressed": E,
                          "aria-label": "Afficher la grille",
                          onClick: () => _((y) => !y),
                          children: (0, d.jsx)(G, { name: "grid", size: 17 }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, d.jsxs)("div", {
                  className: "model-notice",
                  children: [
                    (0, d.jsx)(G, { name: "shield", size: 15 }),
                    (0, d.jsx)("span", {
                      children:
                        "Estimations pédagogiques. Ne pas utiliser pour décider d’une tactique d’intervention réelle.",
                    }),
                    (0, d.jsxs)("button", {
                      onClick: () => {
                        (k("physics"), q("help"));
                      },
                      children: [
                        "Limites du modèle",
                        (0, d.jsx)(G, { name: "chevron", size: 12 }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, d.jsxs)("aside", {
              className: "right-panel",
              children: [
                (0, d.jsxs)("div", {
                  className: "inspector-heading",
                  children: [
                    (0, d.jsx)("span", { children: "INSPECTEUR" }),
                    (0, d.jsx)(G, { name: "settings", size: 15 }),
                  ],
                }),
                (0, d.jsxs)("div", {
                  className: "inspector-content",
                  children: [
                    (m.type === "fan" || m.type === "duct") &&
                      t.fans.some((y) => y.id === W.id) &&
                      (0, d.jsxs)(d.Fragment, {
                        children: [
                          (0, d.jsxs)("div", {
                            className: "element-title",
                            children: [
                              (0, d.jsx)("span", {
                                className: "element-icon teal",
                                children: (0, d.jsx)(G, {
                                  name: "fan",
                                  size: 23,
                                }),
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsxs)("h2", {
                                    children: [
                                      "Ventilateur ",
                                      t.fans.findIndex((y) => y.id === W.id) +
                                        1,
                                    ],
                                  }),
                                  (0, d.jsxs)("span", {
                                    children: [
                                      "Soufflage orientable · ",
                                      Xt(R(W)),
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsx)(W1, {
                                checked: W.active,
                                label: "Activer le ventilateur",
                                onChange: () =>
                                  ht((y) => {
                                    y.fans.find((M) => M.id === W.id).active =
                                      !W.active;
                                  }),
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "parameter-group",
                            children: [
                              (0, d.jsx)("h3", {
                                children: "CARACTÉRISTIQUES",
                              }),
                              (0, d.jsxs)("label", {
                                className: "model-field",
                                children: [
                                  "Type de ventilateur",
                                  (0, d.jsxs)("select", {
                                    "aria-label": "Type de ventilateur",
                                    value: W.model ?? "custom",
                                    onChange: (y) => {
                                      let M = Dl.find(
                                        (H) => H.id === y.target.value,
                                      );
                                      ht((H) => {
                                        let xt = H.fans.find(
                                          (il) => il.id === W.id,
                                        );
                                        ((xt.model = M.id),
                                          (xt.nominalM3H = M.nominalM3H),
                                          zn(xt));
                                      });
                                    },
                                    children: [
                                      (0, d.jsx)("option", {
                                        value: "custom",
                                        disabled: !0,
                                        children: "Personnalisé",
                                      }),
                                      Dl.map((y) =>
                                        (0, d.jsxs)(
                                          "option",
                                          {
                                            value: y.id,
                                            children: [
                                              y.name,
                                              " · ",
                                              yt(y.nominalM3H),
                                              " m³/h",
                                            ],
                                          },
                                          y.id,
                                        ),
                                      ),
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsx)(Vi, {
                                label: "Débit nominal",
                                value: W.nominalM3H,
                                min: 1e3,
                                max: 5e5,
                                step: 500,
                                unit: "m³/h",
                                onChange: (y) =>
                                  ht((M) => {
                                    let H = M.fans.find((xt) => xt.id === W.id);
                                    H.nominalM3H = y;
                                  }),
                              }),
                              (0, d.jsx)(ll, {
                                label: "Vitesse",
                                value: W.speed * 100,
                                min: 0,
                                max: 100,
                                unit: "%",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fans.find((H) => H.id === W.id).speed =
                                      y / 100;
                                  }),
                              }),
                              (0, d.jsx)(ll, {
                                label: "Orientation",
                                value: W.angle,
                                min: 0,
                                max: 360,
                                unit: "°",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fans.find((H) => H.id === W.id).angle = y;
                                  }),
                              }),
                              (0, d.jsx)(ll, {
                                label: "Angle de diffusion",
                                value: W.cone,
                                min: 10,
                                max: 120,
                                unit: "°",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fans.find((H) => H.id === W.id).cone = y;
                                  }),
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "coupling-card",
                            children: [
                              (0, d.jsx)("span", {
                                className: "small-label",
                                children: "CAPTATION DU JET",
                              }),
                              (0, d.jsxs)("strong", {
                                children: [
                                  (0, d.jsx)(G, { name: "door", size: 15 }),
                                  W.duct
                                    ? "Gaine raccordée"
                                    : (Qi?.name ?? "Aucun ouvrant capté"),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", {
                                    children: W.duct
                                      ? "Débit net dans la gaine"
                                      : "Débit net à cet ouvrant",
                                  }),
                                  (0, d.jsx)("b", {
                                    "data-testid": "effective-flow",
                                    children:
                                      W.duct && !al
                                        ? "Non calculé"
                                        : (0, d.jsxs)(d.Fragment, {
                                            children: [
                                              yt(Math.abs(lh?.net ?? 0) * 3600),
                                              " ",
                                              (0, d.jsx)("small", {
                                                children: "m³/h",
                                              }),
                                            ],
                                          }),
                                  }),
                                ],
                              }),
                              Qi &&
                                (0, d.jsxs)("small", {
                                  children: [
                                    "Distance : ",
                                    yt(
                                      Math.hypot(
                                        W.position.x - Qi.center.x,
                                        W.position.y - Qi.center.y,
                                      ),
                                      1,
                                    ),
                                    " m · Couplage : ",
                                    yt((jo?.coupling ?? 0) * 100),
                                    " %",
                                  ],
                                }),
                              (0, d.jsx)("p", {
                                children:
                                  "Le débit traversant dépend des ouvrants et de la résistance du parcours.",
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "duct-controls",
                            children: [
                              (0, d.jsx)("button", {
                                className: "button",
                                onClick: () => {
                                  W.duct
                                    ? ht((y) => {
                                        delete y.fans.find((M) => M.id === W.id)
                                          .duct;
                                      })
                                    : (s("duct"),
                                      an(
                                        "Clique dans une pièce pour placer la sortie de gaine du ventilateur sélectionné.",
                                      ));
                                },
                                children: W.duct
                                  ? "Retirer la gaine"
                                  : "Raccorder une gaine",
                              }),
                              W.duct &&
                                (0, d.jsxs)(d.Fragment, {
                                  children: [
                                    (0, d.jsx)("button", {
                                      className: "text-button",
                                      onClick: () => {
                                        s("duct");
                                      },
                                      children:
                                        "Déplacer la sortie sur ce niveau",
                                    }),
                                    (0, d.jsxs)("label", {
                                      className: "number-field",
                                      children: [
                                        (0, d.jsx)("span", {
                                          children:
                                            "Diamètre de gaine — automatique",
                                        }),
                                        (0, d.jsx)("div", {
                                          children: (0, d.jsx)("input", {
                                            "aria-label": "Diamètre de gaine",
                                            readOnly: !0,
                                            value: al
                                              ? `${Math.round(al.diameter * 1e3)} mm`
                                              : "À confirmer",
                                          }),
                                        }),
                                      ],
                                    }),
                                    (0, d.jsx)("p", {
                                      className: "duct-reference",
                                      children: al
                                        ? `${al.source} · ${al.accessory}. ${al.note}`
                                        : "Référence constructeur non confirmée pour ce ventilateur. Aucun diamètre n’est attribué ; le calcul de cette gaine reste en attente.",
                                    }),
                                    (0, d.jsx)(Vi, {
                                      label: "Longueur de gaine",
                                      value: W.duct.length,
                                      min: 0.1,
                                      max: 200,
                                      step: 1,
                                      unit: "m",
                                      onChange: (y) =>
                                        ht((M) => {
                                          M.fans.find(
                                            (H) => H.id === W.id,
                                          ).duct.length = y;
                                        }),
                                    }),
                                    (0, d.jsxs)("p", {
                                      children: [
                                        "Sortie : ",
                                        Xt(W.duct.floor),
                                        ". Longueur calculée ≥ distance entre les extrémités. Pertes et pression génériques non calibrées.",
                                      ],
                                    }),
                                  ],
                                }),
                            ],
                          }),
                          (0, d.jsx)("button", {
                            className: "text-button remove-equipment",
                            onClick: af,
                            children: "Supprimer ce ventilateur",
                          }),
                          (0, d.jsxs)("p", {
                            className: "inspector-hint",
                            children: [
                              (0, d.jsx)(G, { name: "cursor", size: 14 }),
                              "Glisse le ventilateur sur le plan. 0° = est, 90° = sud.",
                            ],
                          }),
                        ],
                      }),
                    m.type === "fire" &&
                      t.fires.some((y) => y.id === Qt.id) &&
                      (0, d.jsxs)(d.Fragment, {
                        children: [
                          (0, d.jsxs)("div", {
                            className: "element-title",
                            children: [
                              (0, d.jsx)("span", {
                                className: "element-icon orange",
                                children: (0, d.jsx)(G, {
                                  name: "fire",
                                  size: 23,
                                }),
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsxs)("h2", {
                                    children: [
                                      "Foyer ",
                                      t.fires.findIndex((y) => y.id === Qt.id) +
                                        1,
                                    ],
                                  }),
                                  (0, d.jsx)("span", {
                                    children: t.building.rooms.find(
                                      (y) => y.id === Qt.roomId,
                                    )?.name,
                                  }),
                                ],
                              }),
                              (0, d.jsx)(W1, {
                                checked: Qt.active,
                                label: "Activer le foyer",
                                onChange: () =>
                                  ht((y) => {
                                    y.fires.find((M) => M.id === Qt.id).active =
                                      !Qt.active;
                                  }),
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "parameter-group",
                            children: [
                              (0, d.jsx)("h3", {
                                children: "PRODUCTION DU FOYER",
                              }),
                              (0, d.jsx)(Vi, {
                                label: "Puissance thermique",
                                value: Qt.powerKW,
                                min: 0,
                                max: 3e3,
                                step: 100,
                                unit: "kW",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fires.find(
                                      (H) => H.id === Qt.id,
                                    ).powerKW = y;
                                  }),
                              }),
                              (0, d.jsx)(ll, {
                                label: "Production de fumée",
                                value: Qt.smokeGPS,
                                min: 0,
                                max: 10,
                                step: 0.05,
                                unit: "g/s",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fires.find(
                                      (H) => H.id === Qt.id,
                                    ).smokeGPS = y;
                                  }),
                              }),
                              (0, d.jsx)(Vi, {
                                label: "Déclenchement à t =",
                                value: Qt.delay,
                                min: 0,
                                max: 3600,
                                unit: "s",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fires.find((H) => H.id === Qt.id).delay =
                                      y;
                                  }),
                              }),
                            ],
                          }),
                          (0, d.jsx)("button", {
                            className: "text-button remove-equipment",
                            onClick: af,
                            children: "Supprimer ce foyer",
                          }),
                          (0, d.jsxs)("div", {
                            className: "info-card",
                            children: [
                              (0, d.jsx)(G, { name: "fire", size: 18 }),
                              (0, d.jsx)("p", {
                                children: Qt.active
                                  ? a.time < Qt.delay
                                    ? `Foyer en attente jusqu’à ${Bo(Qt.delay)}.`
                                    : "Foyer actif. Les paramètres peuvent être modifiés en cours d’exercice."
                                  : "Foyer éteint. La fumée présente continue de circuler.",
                              }),
                            ],
                          }),
                          (0, d.jsx)("p", {
                            className: "inspector-hint",
                            children:
                              "La production de fumée et la puissance thermique se règlent séparément. Glisse le foyer pour changer de pièce.",
                          }),
                        ],
                      }),
                    m.type === "opening" &&
                      I &&
                      (0, d.jsxs)(d.Fragment, {
                        children: [
                          (0, d.jsxs)("div", {
                            className: "element-title",
                            children: [
                              (0, d.jsx)("span", {
                                className: "element-icon teal",
                                children: (0, d.jsx)(G, {
                                  name: I.kind === "door" ? "door" : "window",
                                  size: 23,
                                }),
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("h2", { children: I.name }),
                                  (0, d.jsxs)("span", {
                                    children: [
                                      I.kind === "door"
                                        ? "Porte"
                                        : I.kind === "window"
                                          ? "Fenêtre"
                                          : I.kind === "roof"
                                            ? "Toiture"
                                            : I.kind === "lightwell"
                                              ? "Saut-de-loup"
                                              : "Communication verticale",
                                      " · ",
                                      yt(I.width, 1),
                                      " × ",
                                      yt(I.height, 1),
                                      " m",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "parameter-group",
                            children: [
                              (0, d.jsx)("h3", {
                                children: "ÉTAT DE L’OUVRANT",
                              }),
                              I.kind === "door" &&
                                (0, d.jsxs)("div", {
                                  className: "stop-controls",
                                  children: [
                                    (0, d.jsx)("button", {
                                      className: "button",
                                      onClick: () =>
                                        ht((y) => {
                                          let M = y.building.openings.find(
                                            (H) => H.id === I.id,
                                          );
                                          M.smokeStop !== void 0
                                            ? delete M.smokeStop
                                            : (M.smokeStop = 0.75);
                                        }),
                                      children:
                                        I.smokeStop !== void 0
                                          ? "Retirer le stop-fumée"
                                          : "Poser un stop-fumée",
                                    }),
                                    I.smokeStop !== void 0 &&
                                      (0, d.jsx)(ll, {
                                        label: "Réduction des échanges",
                                        value: I.smokeStop * 100,
                                        min: 0,
                                        max: 100,
                                        unit: "%",
                                        onChange: (y) =>
                                          ht((M) => {
                                            M.building.openings.find(
                                              (H) => H.id === I.id,
                                            ).smokeStop = y / 100;
                                          }),
                                      }),
                                    (0, d.jsx)("p", {
                                      children:
                                        "À 75 %, conductance et contre-courant réduits à 25 % à pression identique ; les pressions et débits du réseau sont ensuite recalculés.",
                                    }),
                                  ],
                                }),
                              (0, d.jsxs)("div", {
                                className: "binary-buttons",
                                children: [
                                  (0, d.jsx)("button", {
                                    className: I.fraction === 0 ? "active" : "",
                                    onClick: () =>
                                      ht((y) => {
                                        y.building.openings.find(
                                          (M) => M.id === I.id,
                                        ).fraction = 0;
                                      }),
                                    children: "Fermé",
                                  }),
                                  (0, d.jsx)("button", {
                                    className: I.fraction === 1 ? "active" : "",
                                    onClick: () =>
                                      ht((y) => {
                                        y.building.openings.find(
                                          (M) => M.id === I.id,
                                        ).fraction = 1;
                                      }),
                                    children: "Ouvert",
                                  }),
                                ],
                              }),
                              (0, d.jsx)(ll, {
                                label: "Ouverture partielle",
                                value: I.fraction * 100,
                                min: 0,
                                max: 100,
                                unit: "%",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.building.openings.find(
                                      (H) => H.id === I.id,
                                    ).fraction = y / 100;
                                  }),
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "coupling-card",
                            children: [
                              (0, d.jsx)("span", {
                                className: "small-label",
                                children: "ÉCHANGES CALCULÉS",
                              }),
                              (() => {
                                let y = a.flows.find((H) => H.id === I.id),
                                  M = (H) =>
                                    H === null
                                      ? "Extérieur"
                                      : t.building.rooms.find(
                                          (xt) => xt.id === H,
                                        ).name;
                                return (0, d.jsxs)(d.Fragment, {
                                  children: [
                                    (0, d.jsxs)("strong", {
                                      children: [M(I.a), " ↔ ", M(I.b)],
                                    }),
                                    (0, d.jsxs)("div", {
                                      children: [
                                        (0, d.jsx)("span", {
                                          children: "Débit net",
                                        }),
                                        (0, d.jsxs)("b", {
                                          children: [
                                            yt(Math.abs(y.net) * 3600),
                                            " ",
                                            (0, d.jsx)("small", {
                                              children: "m³/h",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, d.jsxs)("div", {
                                      children: [
                                        (0, d.jsx)("span", {
                                          children: "Contre-courant thermique",
                                        }),
                                        (0, d.jsxs)("b", {
                                          children: [
                                            yt(y.exchange * 3600),
                                            " ",
                                            (0, d.jsx)("small", {
                                              children: "m³/h / sens",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, d.jsx)("p", {
                                      children:
                                        I.fraction === 0 && I.leakageArea === 0
                                          ? "Fermeture étanche : aucun passage de fumée."
                                          : Math.abs(y.net) < 0.005
                                            ? "Pas de débit net significatif ; un échange thermique reste possible."
                                            : `Sens net : ${M(y.net > 0 ? I.a : I.b)} → ${M(y.net > 0 ? I.b : I.a)}.`,
                                    }),
                                  ],
                                });
                              })(),
                            ],
                          }),
                        ],
                      }),
                    m.type === "room" &&
                      Be &&
                      (0, d.jsxs)(d.Fragment, {
                        children: [
                          (0, d.jsxs)("div", {
                            className: "element-title",
                            children: [
                              (0, d.jsx)("span", {
                                className: "element-icon teal",
                                children: (0, d.jsx)(G, {
                                  name: "building",
                                  size: 22,
                                }),
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("h2", { children: Be.name }),
                                  (0, d.jsx)("span", {
                                    children: "Volume homogène",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "room-data",
                            children: [
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", {
                                    children: "Dimensions",
                                  }),
                                  (0, d.jsxs)("b", {
                                    children: [
                                      yt(Be.width, 1),
                                      " × ",
                                      yt(Be.depth, 1),
                                      " m",
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", { children: "Volume" }),
                                  (0, d.jsxs)("b", {
                                    children: [
                                      yt(Be.width * Be.depth * Be.height, 1),
                                      " m³",
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", { children: "Fumée" }),
                                  (0, d.jsxs)("b", {
                                    children: [
                                      yt(a.rooms[Be.id].concentration * 1e3),
                                      " mg/m³",
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", {
                                    children: "Température de zone",
                                  }),
                                  (0, d.jsxs)("b", {
                                    children: [
                                      yt(a.rooms[Be.id].temperatureC, 1),
                                      " °C",
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", {
                                    children: "Pression relative",
                                  }),
                                  (0, d.jsxs)("b", {
                                    children: [
                                      yt(a.rooms[Be.id].pressurePa, 2),
                                      " Pa",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, d.jsx)("p", {
                            className: "inspector-hint",
                            children:
                              "Valeurs moyennes sur la pièce entière. Aucune stratification ni température locale n’est résolue.",
                          }),
                        ],
                      }),
                    (0, d.jsxs)("section", {
                      className: "live-measures",
                      children: [
                        (0, d.jsxs)("div", {
                          className: "measure-heading",
                          children: [
                            (0, d.jsx)("h3", { children: "MESURES CALCULÉES" }),
                            (0, d.jsxs)("span", {
                              className: u ? "running-label" : "",
                              children: [
                                (0, d.jsx)("i", {}),
                                u
                                  ? "En cours"
                                  : a.time > 0
                                    ? "En pause"
                                    : "Prêt",
                              ],
                            }),
                          ],
                        }),
                        (0, d.jsxs)("div", {
                          className: "measure-cards",
                          children: [
                            (0, d.jsxs)("div", {
                              children: [
                                (0, d.jsx)("span", {
                                  children: "Fumée présente",
                                }),
                                (0, d.jsxs)("strong", {
                                  "data-testid": "smoke-mass",
                                  children: [
                                    yt(a.massG, 1),
                                    (0, d.jsx)("small", { children: "g" }),
                                  ],
                                }),
                              ],
                            }),
                            (0, d.jsxs)("div", {
                              children: [
                                (0, d.jsx)("span", {
                                  children: "Pic de concentration",
                                }),
                                (0, d.jsxs)("strong", {
                                  "data-testid": "peak-concentration",
                                  children: [
                                    yt(ah),
                                    (0, d.jsx)("small", { children: "mg/m³" }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, d.jsxs)("div", {
                          className: "chart-heading",
                          children: [
                            (0, d.jsx)("span", {
                              children: "Concentration maximale",
                            }),
                            (0, d.jsx)("small", { children: "mg/m³" }),
                          ],
                        }),
                        (0, d.jsxs)("svg", {
                          className: "sparkline",
                          viewBox: "0 0 240 68",
                          role: "img",
                          "aria-label":
                            "Évolution calculée de la concentration maximale",
                          children: [
                            (0, d.jsx)("path", {
                              d: "M0 58H240M0 30H240M0 2H240",
                              stroke: "#e6e6e6",
                              strokeDasharray: "3 4",
                            }),
                            (() => {
                              let y = Math.max(1, ...qe.map((H) => H.c)),
                                M = qe
                                  .map(
                                    (H) =>
                                      `${((H.time - qe[0].time) / Math.max(1, qe[qe.length - 1].time - qe[0].time)) * 240},${58 - (H.c / y) * 54}`,
                                  )
                                  .join(" ");
                              return (0, d.jsxs)(d.Fragment, {
                                children: [
                                  (0, d.jsx)("polygon", {
                                    points: `0,58 ${M} 240,58`,
                                    fill: "#da1b280d",
                                  }),
                                  (0, d.jsx)("polyline", {
                                    points: M || "0,58 240,58",
                                    fill: "none",
                                    stroke: "#da1b28",
                                    strokeWidth: "2",
                                  }),
                                ],
                              });
                            })(),
                          ],
                        }),
                        (0, d.jsxs)("div", {
                          className: "chart-axis",
                          children: [
                            (0, d.jsx)("span", { children: Bo(qe[0].time) }),
                            (0, d.jsx)("span", {
                              children: Bo(qe[qe.length - 1].time),
                            }),
                          ],
                        }),
                        (0, d.jsxs)("div", {
                          className: "exhaust-measure",
                          children: [
                            (0, d.jsx)(G, { name: "wind", size: 16 }),
                            (0, d.jsx)("span", {
                              children: "Évacuation extérieure",
                            }),
                            (0, d.jsxs)("b", {
                              children: [
                                yt(ih),
                                " ",
                                (0, d.jsx)("small", { children: "m³/h" }),
                              ],
                            }),
                          ],
                        }),
                        (0, d.jsxs)("button", {
                          className: "text-button export-measures",
                          onClick: rh,
                          children: [
                            (0, d.jsx)(G, { name: "download", size: 14 }),
                            "Exporter les mesures",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, d.jsxs)("footer", {
          className: "status-bar",
          children: [
            (0, d.jsxs)("div", {
              children: [
                (0, d.jsx)("span", {
                  className: `status-dot ${u ? "running" : ""}`,
                }),
                u
                  ? "Simulation en cours"
                  : a.time > 0
                    ? "Simulation en pause"
                    : "Prêt à simuler",
                (0, d.jsx)("i", {}),
                "Moteur local · pas fixe 0,1 s",
              ],
            }),
            (0, d.jsxs)("div", {
              children: [
                "ECASMOKE v",
                en,
                (0, d.jsx)("span", { children: "Sans connexion ni compte" }),
              ],
            }),
          ],
        }),
        L &&
          (0, d.jsxs)("div", {
            className: `toast ${It ? "error" : ""}`,
            role: It ? "alert" : "status",
            children: [
              (0, d.jsx)(G, { name: It ? "help" : "check", size: 17 }),
              L,
              (0, d.jsx)("button", {
                "aria-label": "Fermer le message",
                onClick: () => et(""),
                children: (0, d.jsx)(G, { name: "close", size: 15 }),
              }),
            ],
          }),
        U &&
          (0, d.jsx)("div", {
            className: "modal-backdrop",
            onClick: (y) => {
              y.target === y.currentTarget && q(null);
            },
            children: (0, d.jsxs)("div", {
              className: "modal",
              role: "dialog",
              "aria-modal": "true",
              "aria-labelledby": "modal-title",
              onKeyDown: (y) => {
                if (y.key !== "Tab") return;
                let M = Array.from(
                    y.currentTarget.querySelectorAll(
                      "button, input, select, a[href]",
                    ),
                  ),
                  H = M[0],
                  xt = M[M.length - 1];
                y.shiftKey && document.activeElement === H
                  ? (y.preventDefault(), xt?.focus())
                  : !y.shiftKey &&
                    document.activeElement === xt &&
                    (y.preventDefault(), H?.focus());
              },
              children: [
                (0, d.jsxs)("div", {
                  className: "modal-header",
                  children: [
                    (0, d.jsxs)("div", {
                      children: [
                        (0, d.jsxs)("span", {
                          className: "eyebrow",
                          children: [
                            "ECASMOKE v",
                            en,
                            " / ATELIER DE VENTILATION",
                          ],
                        }),
                        (0, d.jsx)("h2", {
                          id: "modal-title",
                          children:
                            U === "environment"
                              ? "Conditions extérieures"
                              : "Comprendre le simulateur",
                        }),
                      ],
                    }),
                    (0, d.jsx)("button", {
                      autoFocus: !0,
                      "aria-label": "Fermer la fenêtre",
                      onClick: () => q(null),
                      children: (0, d.jsx)(G, { name: "close", size: 21 }),
                    }),
                  ],
                }),
                U === "environment"
                  ? (0, d.jsxs)("div", {
                      className: "modal-body environment-body",
                      children: [
                        (0, d.jsx)("p", {
                          children:
                            "Ces paramètres agissent immédiatement sur les pressions et les échanges d’air.",
                        }),
                        (0, d.jsx)(Vi, {
                          label: "Température extérieure",
                          value: t.environment.temperatureC,
                          min: -20,
                          max: 45,
                          unit: "°C",
                          onChange: (y) =>
                            ht((M) => {
                              M.environment.temperatureC = y;
                            }),
                        }),
                        (0, d.jsx)(ll, {
                          label: "Vitesse du vent",
                          value: t.environment.windMPS,
                          min: 0,
                          max: 20,
                          step: 0.5,
                          unit: "m/s",
                          onChange: (y) =>
                            ht((M) => {
                              M.environment.windMPS = y;
                            }),
                        }),
                        (0, d.jsx)(ll, {
                          label: "Direction du vent",
                          value: t.environment.windAngle,
                          min: 0,
                          max: 360,
                          unit: "°",
                          onChange: (y) =>
                            ht((M) => {
                              M.environment.windAngle = y;
                            }),
                        }),
                        (0, d.jsx)("p", {
                          className: "inspector-hint",
                          children:
                            "Direction vers laquelle souffle le vent : 0° est, 90° sud, 180° ouest, 270° nord. Le vent est uniforme ; les effets du voisinage ne sont pas résolus.",
                        }),
                        (0, d.jsx)("button", {
                          className: "button primary",
                          onClick: () => q(null),
                          children: "Revenir au plan",
                        }),
                      ],
                    })
                  : (0, d.jsxs)(d.Fragment, {
                      children: [
                        (0, d.jsx)("div", {
                          className: "modal-tabs",
                          children: [
                            ["use", "Prise en main"],
                            ["physics", "Modèle physique"],
                            ["scope", "Périmètre"],
                          ].map(([y, M]) =>
                            (0, d.jsx)(
                              "button",
                              {
                                className: X === y ? "active" : "",
                                onClick: () => k(y),
                                children: M,
                              },
                              y,
                            ),
                          ),
                        }),
                        (0, d.jsxs)("div", {
                          className: "modal-body",
                          children: [
                            X === "use" &&
                              (0, d.jsxs)(d.Fragment, {
                                children: [
                                  (0, d.jsx)("h3", {
                                    children: "Un premier exercice",
                                  }),
                                  (0, d.jsxs)("ol", {
                                    children: [
                                      (0, d.jsx)("li", {
                                        children:
                                          "Démarre la simulation. Le foyer produit de la fumée dans la chambre 1.",
                                      }),
                                      (0, d.jsx)("li", {
                                        children:
                                          "Observe le couloir. Les échanges thermiques transportent la fumée à travers la porte ouverte.",
                                      }),
                                      (0, d.jsx)("li", {
                                        children:
                                          "Ouvre la fenêtre de la chambre 1 sur le plan ou dans la liste. Compare le débit réel à l’entrée.",
                                      }),
                                      (0, d.jsx)("li", {
                                        children:
                                          "Ferme la porte de la chambre, oriente le ventilateur ou change sa vitesse. Observe les nouveaux cheminements.",
                                      }),
                                    ],
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Manipuler le plan",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Clique sur un ouvrant pour l’ouvrir ou le fermer. Sélectionne-le dans la liste pour régler une ouverture partielle. Glisse un équipement sélectionné pour le déplacer. Les outils + ajoutent de nouveaux équipements. La molette règle le zoom ; l’outil « Déplacer » permet de déplacer la vue.",
                                  }),
                                  (0, d.jsxs)("p", {
                                    children: [
                                      (0, d.jsx)("b", { children: "Espace" }),
                                      " : démarrer/pause · ",
                                      (0, d.jsx)("b", { children: "V" }),
                                      " : sélection · ",
                                      (0, d.jsx)("b", { children: "F" }),
                                      " : foyer · ",
                                      (0, d.jsx)("b", { children: "G" }),
                                      " : ventilateur · ",
                                      (0, d.jsx)("b", { children: "H" }),
                                      " : déplacer.",
                                    ],
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Reproduire une situation",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "« Réinitialiser » efface le temps et les fumées en conservant les réglages. « Mémoriser le départ » conserve une configuration sans fumée. « Restaurer le départ » revient à cette configuration. Le JSON contient la géométrie et tous les réglages ; il ne constitue pas un instantané des fumées.",
                                  }),
                                ],
                              }),
                            X === "physics" &&
                              (0, d.jsxs)(d.Fragment, {
                                children: [
                                  (0, d.jsxs)("div", {
                                    className: "model-warning",
                                    children: [
                                      (0, d.jsx)(G, {
                                        name: "shield",
                                        size: 20,
                                      }),
                                      (0, d.jsx)("p", {
                                        children:
                                          "Ce modèle n’est pas une CFD validée. Ses estimations ne permettent aucune décision tactique en intervention réelle.",
                                      }),
                                    ],
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Ce qui est calculé",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Chaque pièce est un volume parfaitement mélangé. Un réseau de pressions équilibre les débits aux ouvrants. Les flux suivent une loi d’orifice avec un coefficient de décharge de 0,62. Les pressions du ventilateur, du vent et la flottabilité thermique simplifiée modifient ce réseau.",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Le ventilateur utilise une courbe pression/débit simplifiée. Sa distance, son orientation, son cône et les murs déterminent l’ouvrant capté. Son débit nominal n’est jamais imposé au bâtiment.",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Le transport de fumée utilise les concentrations des volumes donneurs et conserve la masse, en comptabilisant la fumée évacuée. Un contre-courant thermique modélise des échanges dans les deux sens même lorsque le débit net est nul.",
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Limites à retenir",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Pas de résolution spatiale dans les pièces, de stratification, de toxicité, de visibilité, de combustion dépendante de l’oxygène, de backdraft, de propagation du feu ou de refroidissement par l’eau. Les températures sont des moyennes de zone très simplifiées.",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Le traceur de fumée n’ajoute pas de volume gazeux. L’extérieur est un réservoir d’air propre sans réaspiration. Les coefficients du ventilateur et des échanges thermiques sont illustratifs et non calibrés sur un matériel ou un essai réel.",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "La texture des fumées représente la concentration moyenne de la pièce. Elle ne représente pas des trajectoires résolues. Les flèches aux ouvrants représentent les débits calculés.",
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Contrôles numériques en cours",
                                  }),
                                  (0, d.jsxs)("p", {
                                    children: [
                                      "Erreur de bilan de fumée : ",
                                      a.massErrorG.toExponential(2),
                                      " g.",
                                      (0, d.jsx)("br", {}),
                                      "Résidu maximal des débits : ",
                                      a.flowResidualM3S.toExponential(2),
                                      " m³/s.",
                                    ],
                                  }),
                                ],
                              }),
                            X === "scope" &&
                              (0, d.jsxs)(d.Fragment, {
                                children: [
                                  (0, d.jsxs)("h3", {
                                    children: ["ECASMOKE v", en],
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Ajout de plusieurs foyers et ventilateurs, Batfan, MT236, RVE, RVT, gaines à sortie déplaçable, dix scénarios progressifs, immeubles à trois niveaux, cages étanches ou ouvertes, exutoire en toiture, parkings avec sauts-de-loup et rampes communes ou séparées.",
                                  }),
                                  (0, d.jsx)("h3", { children: "Utilisation" }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Le stop-fumée se pose sur une porte avec une réduction réglable, 75 % par défaut. Les outils + ajoutent un équipement à chaque clic. L’outil Sélection déplace un équipement existant. La liste Équipements permet de sélectionner, régler et supprimer chacun d’eux. Choisis un niveau pour placer une sortie de gaine, y compris sur un autre étage. La coupe s’affiche automatiquement pour plusieurs niveaux. Le bouton Coupe permet de la masquer ou de la réafficher à droite ; le plan se recadre à gauche. Le mobilier est graphique ; les cloisons et portes des appartements délimitent de véritables volumes du moteur.",
                                  }),
                                  (0, d.jsx)("h3", { children: "Limites" }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Un stop-fumée réduit la conductance de passage et les échanges thermiques ; le réseau recalcule ensuite ses pressions. Les débits nominaux des quatre types sont ceux fournis pour cet exercice. Pression maximale générique de 80 Pa, pertes de gaines et échanges verticaux simplifiés, sans calibration constructeur. Chaque niveau de parking est un volume ouvert unique, avec deux cages séparées ; les détails de poteaux et véhicules ne sont pas résolus. Les places de 2,5 × 5 m et l’allée de 6 m sont des dimensions d’exercice, sans validation réglementaire. Le modèle n’est pas une CFD validée.",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Éditeur graphique de murs, courbes constructeur vérifiées, comparaison automatique A/B et installateurs natifs restent à développer. Le HTML fonctionne hors ligne et les anciens scénarios restent importables.",
                                  }),
                                  (0, d.jsx)("button", {
                                    className: "button",
                                    onClick: () => {
                                      (lf("apartment"), q(null));
                                    },
                                    children: "Recharger l’appartement fourni",
                                  }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
              ],
            }),
          }),
      ],
    });
  }
  var Is = Pt(He(), 1);
  (0, eh.createRoot)(document.getElementById("root")).render(
    (0, Is.jsx)(th.default.StrictMode, { children: (0, Is.jsx)(P1, {}) }),
  );
})();
