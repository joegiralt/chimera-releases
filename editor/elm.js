(function(scope){
'use strict';

function F(arity, fun, wrapper) {
  wrapper.a = arity;
  wrapper.f = fun;
  return wrapper;
}

function F2(fun) {
  return F(2, fun, function(a) { return function(b) { return fun(a,b); }; })
}
function F3(fun) {
  return F(3, fun, function(a) {
    return function(b) { return function(c) { return fun(a, b, c); }; };
  });
}
function F4(fun) {
  return F(4, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return fun(a, b, c, d); }; }; };
  });
}
function F5(fun) {
  return F(5, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return fun(a, b, c, d, e); }; }; }; };
  });
}
function F6(fun) {
  return F(6, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return fun(a, b, c, d, e, f); }; }; }; }; };
  });
}
function F7(fun) {
  return F(7, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return fun(a, b, c, d, e, f, g); }; }; }; }; }; };
  });
}
function F8(fun) {
  return F(8, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) {
    return fun(a, b, c, d, e, f, g, h); }; }; }; }; }; }; };
  });
}
function F9(fun) {
  return F(9, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) { return function(i) {
    return fun(a, b, c, d, e, f, g, h, i); }; }; }; }; }; }; }; };
  });
}

function A2(fun, a, b) {
  return fun.a === 2 ? fun.f(a, b) : fun(a)(b);
}
function A3(fun, a, b, c) {
  return fun.a === 3 ? fun.f(a, b, c) : fun(a)(b)(c);
}
function A4(fun, a, b, c, d) {
  return fun.a === 4 ? fun.f(a, b, c, d) : fun(a)(b)(c)(d);
}
function A5(fun, a, b, c, d, e) {
  return fun.a === 5 ? fun.f(a, b, c, d, e) : fun(a)(b)(c)(d)(e);
}
function A6(fun, a, b, c, d, e, f) {
  return fun.a === 6 ? fun.f(a, b, c, d, e, f) : fun(a)(b)(c)(d)(e)(f);
}
function A7(fun, a, b, c, d, e, f, g) {
  return fun.a === 7 ? fun.f(a, b, c, d, e, f, g) : fun(a)(b)(c)(d)(e)(f)(g);
}
function A8(fun, a, b, c, d, e, f, g, h) {
  return fun.a === 8 ? fun.f(a, b, c, d, e, f, g, h) : fun(a)(b)(c)(d)(e)(f)(g)(h);
}
function A9(fun, a, b, c, d, e, f, g, h, i) {
  return fun.a === 9 ? fun.f(a, b, c, d, e, f, g, h, i) : fun(a)(b)(c)(d)(e)(f)(g)(h)(i);
}




// EQUALITY

function _Utils_eq(x, y)
{
	for (
		var pair, stack = [], isEqual = _Utils_eqHelp(x, y, 0, stack);
		isEqual && (pair = stack.pop());
		isEqual = _Utils_eqHelp(pair.a, pair.b, 0, stack)
		)
	{}

	return isEqual;
}

function _Utils_eqHelp(x, y, depth, stack)
{
	if (x === y)
	{
		return true;
	}

	if (typeof x !== 'object' || x === null || y === null)
	{
		typeof x === 'function' && _Debug_crash(5);
		return false;
	}

	if (depth > 100)
	{
		stack.push(_Utils_Tuple2(x,y));
		return true;
	}

	/**_UNUSED/
	if (x.$ === 'Set_elm_builtin')
	{
		x = $elm$core$Set$toList(x);
		y = $elm$core$Set$toList(y);
	}
	if (x.$ === 'RBNode_elm_builtin' || x.$ === 'RBEmpty_elm_builtin')
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	/**/
	if (x.$ < 0)
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	for (var key in x)
	{
		if (!_Utils_eqHelp(x[key], y[key], depth + 1, stack))
		{
			return false;
		}
	}
	return true;
}

var _Utils_equal = F2(_Utils_eq);
var _Utils_notEqual = F2(function(a, b) { return !_Utils_eq(a,b); });



// COMPARISONS

// Code in Generate/JavaScript.hs, Basics.js, and List.js depends on
// the particular integer values assigned to LT, EQ, and GT.

function _Utils_cmp(x, y, ord)
{
	if (typeof x !== 'object')
	{
		return x === y ? /*EQ*/ 0 : x < y ? /*LT*/ -1 : /*GT*/ 1;
	}

	/**_UNUSED/
	if (x instanceof String)
	{
		var a = x.valueOf();
		var b = y.valueOf();
		return a === b ? 0 : a < b ? -1 : 1;
	}
	//*/

	/**/
	if (typeof x.$ === 'undefined')
	//*/
	/**_UNUSED/
	if (x.$[0] === '#')
	//*/
	{
		return (ord = _Utils_cmp(x.a, y.a))
			? ord
			: (ord = _Utils_cmp(x.b, y.b))
				? ord
				: _Utils_cmp(x.c, y.c);
	}

	// traverse conses until end of a list or a mismatch
	for (; x.b && y.b && !(ord = _Utils_cmp(x.a, y.a)); x = x.b, y = y.b) {} // WHILE_CONSES
	return ord || (x.b ? /*GT*/ 1 : y.b ? /*LT*/ -1 : /*EQ*/ 0);
}

var _Utils_lt = F2(function(a, b) { return _Utils_cmp(a, b) < 0; });
var _Utils_le = F2(function(a, b) { return _Utils_cmp(a, b) < 1; });
var _Utils_gt = F2(function(a, b) { return _Utils_cmp(a, b) > 0; });
var _Utils_ge = F2(function(a, b) { return _Utils_cmp(a, b) >= 0; });

var _Utils_compare = F2(function(x, y)
{
	var n = _Utils_cmp(x, y);
	return n < 0 ? $elm$core$Basics$LT : n ? $elm$core$Basics$GT : $elm$core$Basics$EQ;
});


// COMMON VALUES

var _Utils_Tuple0 = 0;
var _Utils_Tuple0_UNUSED = { $: '#0' };

function _Utils_Tuple2(a, b) { return { a: a, b: b }; }
function _Utils_Tuple2_UNUSED(a, b) { return { $: '#2', a: a, b: b }; }

function _Utils_Tuple3(a, b, c) { return { a: a, b: b, c: c }; }
function _Utils_Tuple3_UNUSED(a, b, c) { return { $: '#3', a: a, b: b, c: c }; }

function _Utils_chr(c) { return c; }
function _Utils_chr_UNUSED(c) { return new String(c); }


// RECORDS

function _Utils_update(oldRecord, updatedFields)
{
	var newRecord = {};

	for (var key in oldRecord)
	{
		newRecord[key] = oldRecord[key];
	}

	for (var key in updatedFields)
	{
		newRecord[key] = updatedFields[key];
	}

	return newRecord;
}


// APPEND

var _Utils_append = F2(_Utils_ap);

function _Utils_ap(xs, ys)
{
	// append Strings
	if (typeof xs === 'string')
	{
		return xs + ys;
	}

	// append Lists
	if (!xs.b)
	{
		return ys;
	}
	var root = _List_Cons(xs.a, ys);
	xs = xs.b
	for (var curr = root; xs.b; xs = xs.b) // WHILE_CONS
	{
		curr = curr.b = _List_Cons(xs.a, ys);
	}
	return root;
}



var _List_Nil = { $: 0 };
var _List_Nil_UNUSED = { $: '[]' };

function _List_Cons(hd, tl) { return { $: 1, a: hd, b: tl }; }
function _List_Cons_UNUSED(hd, tl) { return { $: '::', a: hd, b: tl }; }


var _List_cons = F2(_List_Cons);

function _List_fromArray(arr)
{
	var out = _List_Nil;
	for (var i = arr.length; i--; )
	{
		out = _List_Cons(arr[i], out);
	}
	return out;
}

function _List_toArray(xs)
{
	for (var out = []; xs.b; xs = xs.b) // WHILE_CONS
	{
		out.push(xs.a);
	}
	return out;
}

var _List_map2 = F3(function(f, xs, ys)
{
	for (var arr = []; xs.b && ys.b; xs = xs.b, ys = ys.b) // WHILE_CONSES
	{
		arr.push(A2(f, xs.a, ys.a));
	}
	return _List_fromArray(arr);
});

var _List_map3 = F4(function(f, xs, ys, zs)
{
	for (var arr = []; xs.b && ys.b && zs.b; xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A3(f, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map4 = F5(function(f, ws, xs, ys, zs)
{
	for (var arr = []; ws.b && xs.b && ys.b && zs.b; ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A4(f, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_sortBy = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		return _Utils_cmp(f(a), f(b));
	}));
});

var _List_sortWith = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		var ord = A2(f, a, b);
		return ord === $elm$core$Basics$EQ ? 0 : ord === $elm$core$Basics$LT ? -1 : 1;
	}));
});



var _JsArray_empty = [];

function _JsArray_singleton(value)
{
    return [value];
}

function _JsArray_length(array)
{
    return array.length;
}

var _JsArray_initialize = F3(function(size, offset, func)
{
    var result = new Array(size);

    for (var i = 0; i < size; i++)
    {
        result[i] = func(offset + i);
    }

    return result;
});

var _JsArray_initializeFromList = F2(function (max, ls)
{
    var result = new Array(max);

    for (var i = 0; i < max && ls.b; i++)
    {
        result[i] = ls.a;
        ls = ls.b;
    }

    result.length = i;
    return _Utils_Tuple2(result, ls);
});

var _JsArray_unsafeGet = F2(function(index, array)
{
    return array[index];
});

var _JsArray_unsafeSet = F3(function(index, value, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[index] = value;
    return result;
});

var _JsArray_push = F2(function(value, array)
{
    var length = array.length;
    var result = new Array(length + 1);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[length] = value;
    return result;
});

var _JsArray_foldl = F3(function(func, acc, array)
{
    var length = array.length;

    for (var i = 0; i < length; i++)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_foldr = F3(function(func, acc, array)
{
    for (var i = array.length - 1; i >= 0; i--)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_map = F2(function(func, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = func(array[i]);
    }

    return result;
});

var _JsArray_indexedMap = F3(function(func, offset, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = A2(func, offset + i, array[i]);
    }

    return result;
});

var _JsArray_slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

var _JsArray_appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});



// LOG

var _Debug_log = F2(function(tag, value)
{
	return value;
});

var _Debug_log_UNUSED = F2(function(tag, value)
{
	console.log(tag + ': ' + _Debug_toString(value));
	return value;
});


// TODOS

function _Debug_todo(moduleName, region)
{
	return function(message) {
		_Debug_crash(8, moduleName, region, message);
	};
}

function _Debug_todoCase(moduleName, region, value)
{
	return function(message) {
		_Debug_crash(9, moduleName, region, value, message);
	};
}


// TO STRING

function _Debug_toString(value)
{
	return '<internals>';
}

function _Debug_toString_UNUSED(value)
{
	return _Debug_toAnsiString(false, value);
}

function _Debug_toAnsiString(ansi, value)
{
	if (typeof value === 'function')
	{
		return _Debug_internalColor(ansi, '<function>');
	}

	if (typeof value === 'boolean')
	{
		return _Debug_ctorColor(ansi, value ? 'True' : 'False');
	}

	if (typeof value === 'number')
	{
		return _Debug_numberColor(ansi, value + '');
	}

	if (value instanceof String)
	{
		return _Debug_charColor(ansi, "'" + _Debug_addSlashes(value, true) + "'");
	}

	if (typeof value === 'string')
	{
		return _Debug_stringColor(ansi, '"' + _Debug_addSlashes(value, false) + '"');
	}

	if (typeof value === 'object' && '$' in value)
	{
		var tag = value.$;

		if (typeof tag === 'number')
		{
			return _Debug_internalColor(ansi, '<internals>');
		}

		if (tag[0] === '#')
		{
			var output = [];
			for (var k in value)
			{
				if (k === '$') continue;
				output.push(_Debug_toAnsiString(ansi, value[k]));
			}
			return '(' + output.join(',') + ')';
		}

		if (tag === 'Set_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Set')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Set$toList(value));
		}

		if (tag === 'RBNode_elm_builtin' || tag === 'RBEmpty_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Dict')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Dict$toList(value));
		}

		if (tag === 'Array_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Array')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Array$toList(value));
		}

		if (tag === '::' || tag === '[]')
		{
			var output = '[';

			value.b && (output += _Debug_toAnsiString(ansi, value.a), value = value.b)

			for (; value.b; value = value.b) // WHILE_CONS
			{
				output += ',' + _Debug_toAnsiString(ansi, value.a);
			}
			return output + ']';
		}

		var output = '';
		for (var i in value)
		{
			if (i === '$') continue;
			var str = _Debug_toAnsiString(ansi, value[i]);
			var c0 = str[0];
			var parenless = c0 === '{' || c0 === '(' || c0 === '[' || c0 === '<' || c0 === '"' || str.indexOf(' ') < 0;
			output += ' ' + (parenless ? str : '(' + str + ')');
		}
		return _Debug_ctorColor(ansi, tag) + output;
	}

	if (typeof DataView === 'function' && value instanceof DataView)
	{
		return _Debug_stringColor(ansi, '<' + value.byteLength + ' bytes>');
	}

	if (typeof File !== 'undefined' && value instanceof File)
	{
		return _Debug_internalColor(ansi, '<' + value.name + '>');
	}

	if (typeof value === 'object')
	{
		var output = [];
		for (var key in value)
		{
			var field = key[0] === '_' ? key.slice(1) : key;
			output.push(_Debug_fadeColor(ansi, field) + ' = ' + _Debug_toAnsiString(ansi, value[key]));
		}
		if (output.length === 0)
		{
			return '{}';
		}
		return '{ ' + output.join(', ') + ' }';
	}

	return _Debug_internalColor(ansi, '<internals>');
}

function _Debug_addSlashes(str, isChar)
{
	var s = str
		.replace(/\\/g, '\\\\')
		.replace(/\n/g, '\\n')
		.replace(/\t/g, '\\t')
		.replace(/\r/g, '\\r')
		.replace(/\v/g, '\\v')
		.replace(/\0/g, '\\0');

	if (isChar)
	{
		return s.replace(/\'/g, '\\\'');
	}
	else
	{
		return s.replace(/\"/g, '\\"');
	}
}

function _Debug_ctorColor(ansi, string)
{
	return ansi ? '\x1b[96m' + string + '\x1b[0m' : string;
}

function _Debug_numberColor(ansi, string)
{
	return ansi ? '\x1b[95m' + string + '\x1b[0m' : string;
}

function _Debug_stringColor(ansi, string)
{
	return ansi ? '\x1b[93m' + string + '\x1b[0m' : string;
}

function _Debug_charColor(ansi, string)
{
	return ansi ? '\x1b[92m' + string + '\x1b[0m' : string;
}

function _Debug_fadeColor(ansi, string)
{
	return ansi ? '\x1b[37m' + string + '\x1b[0m' : string;
}

function _Debug_internalColor(ansi, string)
{
	return ansi ? '\x1b[36m' + string + '\x1b[0m' : string;
}

function _Debug_toHexDigit(n)
{
	return String.fromCharCode(n < 10 ? 48 + n : 55 + n);
}


// CRASH


function _Debug_crash(identifier)
{
	throw new Error('https://github.com/elm/core/blob/1.0.0/hints/' + identifier + '.md');
}


function _Debug_crash_UNUSED(identifier, fact1, fact2, fact3, fact4)
{
	switch(identifier)
	{
		case 0:
			throw new Error('What node should I take over? In JavaScript I need something like:\n\n    Elm.Main.init({\n        node: document.getElementById("elm-node")\n    })\n\nYou need to do this with any Browser.sandbox or Browser.element program.');

		case 1:
			throw new Error('Browser.application programs cannot handle URLs like this:\n\n    ' + document.location.href + '\n\nWhat is the root? The root of your file system? Try looking at this program with `elm reactor` or some other server.');

		case 2:
			var jsonErrorString = fact1;
			throw new Error('Problem with the flags given to your Elm program on initialization.\n\n' + jsonErrorString);

		case 3:
			var portName = fact1;
			throw new Error('There can only be one port named `' + portName + '`, but your program has multiple.');

		case 4:
			var portName = fact1;
			var problem = fact2;
			throw new Error('Trying to send an unexpected type of value through port `' + portName + '`:\n' + problem);

		case 5:
			throw new Error('Trying to use `(==)` on functions.\nThere is no way to know if functions are "the same" in the Elm sense.\nRead more about this at https://package.elm-lang.org/packages/elm/core/latest/Basics#== which describes why it is this way and what the better version will look like.');

		case 6:
			var moduleName = fact1;
			throw new Error('Your page is loading multiple Elm scripts with a module named ' + moduleName + '. Maybe a duplicate script is getting loaded accidentally? If not, rename one of them so I know which is which!');

		case 8:
			var moduleName = fact1;
			var region = fact2;
			var message = fact3;
			throw new Error('TODO in module `' + moduleName + '` ' + _Debug_regionToString(region) + '\n\n' + message);

		case 9:
			var moduleName = fact1;
			var region = fact2;
			var value = fact3;
			var message = fact4;
			throw new Error(
				'TODO in module `' + moduleName + '` from the `case` expression '
				+ _Debug_regionToString(region) + '\n\nIt received the following value:\n\n    '
				+ _Debug_toString(value).replace('\n', '\n    ')
				+ '\n\nBut the branch that handles it says:\n\n    ' + message.replace('\n', '\n    ')
			);

		case 10:
			throw new Error('Bug in https://github.com/elm/virtual-dom/issues');

		case 11:
			throw new Error('Cannot perform mod 0. Division by zero error.');
	}
}

function _Debug_regionToString(region)
{
	if (region.dE.bB === region.c2.bB)
	{
		return 'on line ' + region.dE.bB;
	}
	return 'on lines ' + region.dE.bB + ' through ' + region.c2.bB;
}



// MATH

var _Basics_add = F2(function(a, b) { return a + b; });
var _Basics_sub = F2(function(a, b) { return a - b; });
var _Basics_mul = F2(function(a, b) { return a * b; });
var _Basics_fdiv = F2(function(a, b) { return a / b; });
var _Basics_idiv = F2(function(a, b) { return (a / b) | 0; });
var _Basics_pow = F2(Math.pow);

var _Basics_remainderBy = F2(function(b, a) { return a % b; });

// https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/divmodnote-letter.pdf
var _Basics_modBy = F2(function(modulus, x)
{
	var answer = x % modulus;
	return modulus === 0
		? _Debug_crash(11)
		:
	((answer > 0 && modulus < 0) || (answer < 0 && modulus > 0))
		? answer + modulus
		: answer;
});


// TRIGONOMETRY

var _Basics_pi = Math.PI;
var _Basics_e = Math.E;
var _Basics_cos = Math.cos;
var _Basics_sin = Math.sin;
var _Basics_tan = Math.tan;
var _Basics_acos = Math.acos;
var _Basics_asin = Math.asin;
var _Basics_atan = Math.atan;
var _Basics_atan2 = F2(Math.atan2);


// MORE MATH

function _Basics_toFloat(x) { return x; }
function _Basics_truncate(n) { return n | 0; }
function _Basics_isInfinite(n) { return n === Infinity || n === -Infinity; }

var _Basics_ceiling = Math.ceil;
var _Basics_floor = Math.floor;
var _Basics_round = Math.round;
var _Basics_sqrt = Math.sqrt;
var _Basics_log = Math.log;
var _Basics_isNaN = isNaN;


// BOOLEANS

function _Basics_not(bool) { return !bool; }
var _Basics_and = F2(function(a, b) { return a && b; });
var _Basics_or  = F2(function(a, b) { return a || b; });
var _Basics_xor = F2(function(a, b) { return a !== b; });



var _String_cons = F2(function(chr, str)
{
	return chr + str;
});

function _String_uncons(string)
{
	var word = string.charCodeAt(0);
	return !isNaN(word)
		? $elm$core$Maybe$Just(
			0xD800 <= word && word <= 0xDBFF
				? _Utils_Tuple2(_Utils_chr(string[0] + string[1]), string.slice(2))
				: _Utils_Tuple2(_Utils_chr(string[0]), string.slice(1))
		)
		: $elm$core$Maybe$Nothing;
}

var _String_append = F2(function(a, b)
{
	return a + b;
});

function _String_length(str)
{
	return str.length;
}

var _String_map = F2(function(func, string)
{
	var len = string.length;
	var array = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = string.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			array[i] = func(_Utils_chr(string[i] + string[i+1]));
			i += 2;
			continue;
		}
		array[i] = func(_Utils_chr(string[i]));
		i++;
	}
	return array.join('');
});

var _String_filter = F2(function(isGood, str)
{
	var arr = [];
	var len = str.length;
	var i = 0;
	while (i < len)
	{
		var char = str[i];
		var word = str.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += str[i];
			i++;
		}

		if (isGood(_Utils_chr(char)))
		{
			arr.push(char);
		}
	}
	return arr.join('');
});

function _String_reverse(str)
{
	var len = str.length;
	var arr = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = str.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			arr[len - i] = str[i + 1];
			i++;
			arr[len - i] = str[i - 1];
			i++;
		}
		else
		{
			arr[len - i] = str[i];
			i++;
		}
	}
	return arr.join('');
}

var _String_foldl = F3(function(func, state, string)
{
	var len = string.length;
	var i = 0;
	while (i < len)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += string[i];
			i++;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_foldr = F3(function(func, state, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_split = F2(function(sep, str)
{
	return str.split(sep);
});

var _String_join = F2(function(sep, strs)
{
	return strs.join(sep);
});

var _String_slice = F3(function(start, end, str) {
	return str.slice(start, end);
});

function _String_trim(str)
{
	return str.trim();
}

function _String_trimLeft(str)
{
	return str.replace(/^\s+/, '');
}

function _String_trimRight(str)
{
	return str.replace(/\s+$/, '');
}

function _String_words(str)
{
	return _List_fromArray(str.trim().split(/\s+/g));
}

function _String_lines(str)
{
	return _List_fromArray(str.split(/\r\n|\r|\n/g));
}

function _String_toUpper(str)
{
	return str.toUpperCase();
}

function _String_toLower(str)
{
	return str.toLowerCase();
}

var _String_any = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (isGood(_Utils_chr(char)))
		{
			return true;
		}
	}
	return false;
});

var _String_all = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (!isGood(_Utils_chr(char)))
		{
			return false;
		}
	}
	return true;
});

var _String_contains = F2(function(sub, str)
{
	return str.indexOf(sub) > -1;
});

var _String_startsWith = F2(function(sub, str)
{
	return str.indexOf(sub) === 0;
});

var _String_endsWith = F2(function(sub, str)
{
	return str.length >= sub.length &&
		str.lastIndexOf(sub) === str.length - sub.length;
});

var _String_indexes = F2(function(sub, str)
{
	var subLen = sub.length;

	if (subLen < 1)
	{
		return _List_Nil;
	}

	var i = 0;
	var is = [];

	while ((i = str.indexOf(sub, i)) > -1)
	{
		is.push(i);
		i = i + subLen;
	}

	return _List_fromArray(is);
});


// TO STRING

function _String_fromNumber(number)
{
	return number + '';
}


// INT CONVERSIONS

function _String_toInt(str)
{
	var total = 0;
	var code0 = str.charCodeAt(0);
	var start = code0 == 0x2B /* + */ || code0 == 0x2D /* - */ ? 1 : 0;

	for (var i = start; i < str.length; ++i)
	{
		var code = str.charCodeAt(i);
		if (code < 0x30 || 0x39 < code)
		{
			return $elm$core$Maybe$Nothing;
		}
		total = 10 * total + code - 0x30;
	}

	return i == start
		? $elm$core$Maybe$Nothing
		: $elm$core$Maybe$Just(code0 == 0x2D ? -total : total);
}


// FLOAT CONVERSIONS

function _String_toFloat(s)
{
	// check if it is a hex, octal, or binary number
	if (s.length === 0 || /[\sxbo]/.test(s))
	{
		return $elm$core$Maybe$Nothing;
	}
	var n = +s;
	// faster isNaN check
	return n === n ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
}

function _String_fromList(chars)
{
	return _List_toArray(chars).join('');
}




function _Char_toCode(char)
{
	var code = char.charCodeAt(0);
	if (0xD800 <= code && code <= 0xDBFF)
	{
		return (code - 0xD800) * 0x400 + char.charCodeAt(1) - 0xDC00 + 0x10000
	}
	return code;
}

function _Char_fromCode(code)
{
	return _Utils_chr(
		(code < 0 || 0x10FFFF < code)
			? '\uFFFD'
			:
		(code <= 0xFFFF)
			? String.fromCharCode(code)
			:
		(code -= 0x10000,
			String.fromCharCode(Math.floor(code / 0x400) + 0xD800, code % 0x400 + 0xDC00)
		)
	);
}

function _Char_toUpper(char)
{
	return _Utils_chr(char.toUpperCase());
}

function _Char_toLower(char)
{
	return _Utils_chr(char.toLowerCase());
}

function _Char_toLocaleUpper(char)
{
	return _Utils_chr(char.toLocaleUpperCase());
}

function _Char_toLocaleLower(char)
{
	return _Utils_chr(char.toLocaleLowerCase());
}



/**_UNUSED/
function _Json_errorToString(error)
{
	return $elm$json$Json$Decode$errorToString(error);
}
//*/


// CORE DECODERS

function _Json_succeed(msg)
{
	return {
		$: 0,
		a: msg
	};
}

function _Json_fail(msg)
{
	return {
		$: 1,
		a: msg
	};
}

function _Json_decodePrim(decoder)
{
	return { $: 2, b: decoder };
}

var _Json_decodeInt = _Json_decodePrim(function(value) {
	return (typeof value !== 'number')
		? _Json_expecting('an INT', value)
		:
	(-2147483647 < value && value < 2147483647 && (value | 0) === value)
		? $elm$core$Result$Ok(value)
		:
	(isFinite(value) && !(value % 1))
		? $elm$core$Result$Ok(value)
		: _Json_expecting('an INT', value);
});

var _Json_decodeBool = _Json_decodePrim(function(value) {
	return (typeof value === 'boolean')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a BOOL', value);
});

var _Json_decodeFloat = _Json_decodePrim(function(value) {
	return (typeof value === 'number')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a FLOAT', value);
});

var _Json_decodeValue = _Json_decodePrim(function(value) {
	return $elm$core$Result$Ok(_Json_wrap(value));
});

var _Json_decodeString = _Json_decodePrim(function(value) {
	return (typeof value === 'string')
		? $elm$core$Result$Ok(value)
		: (value instanceof String)
			? $elm$core$Result$Ok(value + '')
			: _Json_expecting('a STRING', value);
});

function _Json_decodeList(decoder) { return { $: 3, b: decoder }; }
function _Json_decodeArray(decoder) { return { $: 4, b: decoder }; }

function _Json_decodeNull(value) { return { $: 5, c: value }; }

var _Json_decodeField = F2(function(field, decoder)
{
	return {
		$: 6,
		d: field,
		b: decoder
	};
});

var _Json_decodeIndex = F2(function(index, decoder)
{
	return {
		$: 7,
		e: index,
		b: decoder
	};
});

function _Json_decodeKeyValuePairs(decoder)
{
	return {
		$: 8,
		b: decoder
	};
}

function _Json_mapMany(f, decoders)
{
	return {
		$: 9,
		f: f,
		g: decoders
	};
}

var _Json_andThen = F2(function(callback, decoder)
{
	return {
		$: 10,
		b: decoder,
		h: callback
	};
});

function _Json_oneOf(decoders)
{
	return {
		$: 11,
		g: decoders
	};
}


// DECODING OBJECTS

var _Json_map1 = F2(function(f, d1)
{
	return _Json_mapMany(f, [d1]);
});

var _Json_map2 = F3(function(f, d1, d2)
{
	return _Json_mapMany(f, [d1, d2]);
});

var _Json_map3 = F4(function(f, d1, d2, d3)
{
	return _Json_mapMany(f, [d1, d2, d3]);
});

var _Json_map4 = F5(function(f, d1, d2, d3, d4)
{
	return _Json_mapMany(f, [d1, d2, d3, d4]);
});

var _Json_map5 = F6(function(f, d1, d2, d3, d4, d5)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5]);
});

var _Json_map6 = F7(function(f, d1, d2, d3, d4, d5, d6)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6]);
});

var _Json_map7 = F8(function(f, d1, d2, d3, d4, d5, d6, d7)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7]);
});

var _Json_map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});


// DECODE

var _Json_runOnString = F2(function(decoder, string)
{
	try
	{
		var value = JSON.parse(string);
		return _Json_runHelp(decoder, value);
	}
	catch (e)
	{
		return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'This is not valid JSON! ' + e.message, _Json_wrap(string)));
	}
});

var _Json_run = F2(function(decoder, value)
{
	return _Json_runHelp(decoder, _Json_unwrap(value));
});

function _Json_runHelp(decoder, value)
{
	switch (decoder.$)
	{
		case 2:
			return decoder.b(value);

		case 5:
			return (value === null)
				? $elm$core$Result$Ok(decoder.c)
				: _Json_expecting('null', value);

		case 3:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('a LIST', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _List_fromArray);

		case 4:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _Json_toElmArray);

		case 6:
			var field = decoder.d;
			if (typeof value !== 'object' || value === null || !(field in value))
			{
				return _Json_expecting('an OBJECT with a field named `' + field + '`', value);
			}
			var result = _Json_runHelp(decoder.b, value[field]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, field, result.a));

		case 7:
			var index = decoder.e;
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			if (index >= value.length)
			{
				return _Json_expecting('a LONGER array. Need index ' + index + ' but only see ' + value.length + ' entries', value);
			}
			var result = _Json_runHelp(decoder.b, value[index]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, index, result.a));

		case 8:
			if (typeof value !== 'object' || value === null || _Json_isArray(value))
			{
				return _Json_expecting('an OBJECT', value);
			}

			var keyValuePairs = _List_Nil;
			// TODO test perf of Object.keys and switch when support is good enough
			for (var key in value)
			{
				if (value.hasOwnProperty(key))
				{
					var result = _Json_runHelp(decoder.b, value[key]);
					if (!$elm$core$Result$isOk(result))
					{
						return $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, key, result.a));
					}
					keyValuePairs = _List_Cons(_Utils_Tuple2(key, result.a), keyValuePairs);
				}
			}
			return $elm$core$Result$Ok($elm$core$List$reverse(keyValuePairs));

		case 9:
			var answer = decoder.f;
			var decoders = decoder.g;
			for (var i = 0; i < decoders.length; i++)
			{
				var result = _Json_runHelp(decoders[i], value);
				if (!$elm$core$Result$isOk(result))
				{
					return result;
				}
				answer = answer(result.a);
			}
			return $elm$core$Result$Ok(answer);

		case 10:
			var result = _Json_runHelp(decoder.b, value);
			return (!$elm$core$Result$isOk(result))
				? result
				: _Json_runHelp(decoder.h(result.a), value);

		case 11:
			var errors = _List_Nil;
			for (var temp = decoder.g; temp.b; temp = temp.b) // WHILE_CONS
			{
				var result = _Json_runHelp(temp.a, value);
				if ($elm$core$Result$isOk(result))
				{
					return result;
				}
				errors = _List_Cons(result.a, errors);
			}
			return $elm$core$Result$Err($elm$json$Json$Decode$OneOf($elm$core$List$reverse(errors)));

		case 1:
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, decoder.a, _Json_wrap(value)));

		case 0:
			return $elm$core$Result$Ok(decoder.a);
	}
}

function _Json_runArrayDecoder(decoder, value, toElmValue)
{
	var len = value.length;
	var array = new Array(len);
	for (var i = 0; i < len; i++)
	{
		var result = _Json_runHelp(decoder, value[i]);
		if (!$elm$core$Result$isOk(result))
		{
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, i, result.a));
		}
		array[i] = result.a;
	}
	return $elm$core$Result$Ok(toElmValue(array));
}

function _Json_isArray(value)
{
	return Array.isArray(value) || (typeof FileList !== 'undefined' && value instanceof FileList);
}

function _Json_toElmArray(array)
{
	return A2($elm$core$Array$initialize, array.length, function(i) { return array[i]; });
}

function _Json_expecting(type, value)
{
	return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'Expecting ' + type, _Json_wrap(value)));
}


// EQUALITY

function _Json_equality(x, y)
{
	if (x === y)
	{
		return true;
	}

	if (x.$ !== y.$)
	{
		return false;
	}

	switch (x.$)
	{
		case 0:
		case 1:
			return x.a === y.a;

		case 2:
			return x.b === y.b;

		case 5:
			return x.c === y.c;

		case 3:
		case 4:
		case 8:
			return _Json_equality(x.b, y.b);

		case 6:
			return x.d === y.d && _Json_equality(x.b, y.b);

		case 7:
			return x.e === y.e && _Json_equality(x.b, y.b);

		case 9:
			return x.f === y.f && _Json_listEquality(x.g, y.g);

		case 10:
			return x.h === y.h && _Json_equality(x.b, y.b);

		case 11:
			return _Json_listEquality(x.g, y.g);
	}
}

function _Json_listEquality(aDecoders, bDecoders)
{
	var len = aDecoders.length;
	if (len !== bDecoders.length)
	{
		return false;
	}
	for (var i = 0; i < len; i++)
	{
		if (!_Json_equality(aDecoders[i], bDecoders[i]))
		{
			return false;
		}
	}
	return true;
}


// ENCODE

var _Json_encode = F2(function(indentLevel, value)
{
	return JSON.stringify(_Json_unwrap(value), null, indentLevel) + '';
});

function _Json_wrap_UNUSED(value) { return { $: 0, a: value }; }
function _Json_unwrap_UNUSED(value) { return value.a; }

function _Json_wrap(value) { return value; }
function _Json_unwrap(value) { return value; }

function _Json_emptyArray() { return []; }
function _Json_emptyObject() { return {}; }

var _Json_addField = F3(function(key, value, object)
{
	object[key] = _Json_unwrap(value);
	return object;
});

function _Json_addEntry(func)
{
	return F2(function(entry, array)
	{
		array.push(_Json_unwrap(func(entry)));
		return array;
	});
}

var _Json_encodeNull = _Json_wrap(null);



// TASKS

function _Scheduler_succeed(value)
{
	return {
		$: 0,
		a: value
	};
}

function _Scheduler_fail(error)
{
	return {
		$: 1,
		a: error
	};
}

function _Scheduler_binding(callback)
{
	return {
		$: 2,
		b: callback,
		c: null
	};
}

var _Scheduler_andThen = F2(function(callback, task)
{
	return {
		$: 3,
		b: callback,
		d: task
	};
});

var _Scheduler_onError = F2(function(callback, task)
{
	return {
		$: 4,
		b: callback,
		d: task
	};
});

function _Scheduler_receive(callback)
{
	return {
		$: 5,
		b: callback
	};
}


// PROCESSES

var _Scheduler_guid = 0;

function _Scheduler_rawSpawn(task)
{
	var proc = {
		$: 0,
		e: _Scheduler_guid++,
		f: task,
		g: null,
		h: []
	};

	_Scheduler_enqueue(proc);

	return proc;
}

function _Scheduler_spawn(task)
{
	return _Scheduler_binding(function(callback) {
		callback(_Scheduler_succeed(_Scheduler_rawSpawn(task)));
	});
}

function _Scheduler_rawSend(proc, msg)
{
	proc.h.push(msg);
	_Scheduler_enqueue(proc);
}

var _Scheduler_send = F2(function(proc, msg)
{
	return _Scheduler_binding(function(callback) {
		_Scheduler_rawSend(proc, msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});

function _Scheduler_kill(proc)
{
	return _Scheduler_binding(function(callback) {
		var task = proc.f;
		if (task.$ === 2 && task.c)
		{
			task.c();
		}

		proc.f = null;

		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/* STEP PROCESSES

type alias Process =
  { $ : tag
  , id : unique_id
  , root : Task
  , stack : null | { $: SUCCEED | FAIL, a: callback, b: stack }
  , mailbox : [msg]
  }

*/


var _Scheduler_working = false;
var _Scheduler_queue = [];


function _Scheduler_enqueue(proc)
{
	_Scheduler_queue.push(proc);
	if (_Scheduler_working)
	{
		return;
	}
	_Scheduler_working = true;
	while (proc = _Scheduler_queue.shift())
	{
		_Scheduler_step(proc);
	}
	_Scheduler_working = false;
}


function _Scheduler_step(proc)
{
	while (proc.f)
	{
		var rootTag = proc.f.$;
		if (rootTag === 0 || rootTag === 1)
		{
			while (proc.g && proc.g.$ !== rootTag)
			{
				proc.g = proc.g.i;
			}
			if (!proc.g)
			{
				return;
			}
			proc.f = proc.g.b(proc.f.a);
			proc.g = proc.g.i;
		}
		else if (rootTag === 2)
		{
			proc.f.c = proc.f.b(function(newRoot) {
				proc.f = newRoot;
				_Scheduler_enqueue(proc);
			});
			return;
		}
		else if (rootTag === 5)
		{
			if (proc.h.length === 0)
			{
				return;
			}
			proc.f = proc.f.b(proc.h.shift());
		}
		else // if (rootTag === 3 || rootTag === 4)
		{
			proc.g = {
				$: rootTag === 3 ? 0 : 1,
				b: proc.f.b,
				i: proc.g
			};
			proc.f = proc.f.d;
		}
	}
}



function _Process_sleep(time)
{
	return _Scheduler_binding(function(callback) {
		var id = setTimeout(function() {
			callback(_Scheduler_succeed(_Utils_Tuple0));
		}, time);

		return function() { clearTimeout(id); };
	});
}




// PROGRAMS


var _Platform_worker = F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.fT,
		impl.gC,
		impl.gt,
		function() { return function() {} }
	);
});



// INITIALIZE A PROGRAM


function _Platform_initialize(flagDecoder, args, init, update, subscriptions, stepperBuilder)
{
	var result = A2(_Json_run, flagDecoder, _Json_wrap(args ? args['flags'] : undefined));
	$elm$core$Result$isOk(result) || _Debug_crash(2 /**_UNUSED/, _Json_errorToString(result.a) /**/);
	var managers = {};
	var initPair = init(result.a);
	var model = initPair.a;
	var stepper = stepperBuilder(sendToApp, model);
	var ports = _Platform_setupEffects(managers, sendToApp);

	function sendToApp(msg, viewMetadata)
	{
		var pair = A2(update, msg, model);
		stepper(model = pair.a, viewMetadata);
		_Platform_enqueueEffects(managers, pair.b, subscriptions(model));
	}

	_Platform_enqueueEffects(managers, initPair.b, subscriptions(model));

	return ports ? { ports: ports } : {};
}



// TRACK PRELOADS
//
// This is used by code in elm/browser and elm/http
// to register any HTTP requests that are triggered by init.
//


var _Platform_preload;


function _Platform_registerPreload(url)
{
	_Platform_preload.add(url);
}



// EFFECT MANAGERS


var _Platform_effectManagers = {};


function _Platform_setupEffects(managers, sendToApp)
{
	var ports;

	// setup all necessary effect managers
	for (var key in _Platform_effectManagers)
	{
		var manager = _Platform_effectManagers[key];

		if (manager.a)
		{
			ports = ports || {};
			ports[key] = manager.a(key, sendToApp);
		}

		managers[key] = _Platform_instantiateManager(manager, sendToApp);
	}

	return ports;
}


function _Platform_createManager(init, onEffects, onSelfMsg, cmdMap, subMap)
{
	return {
		b: init,
		c: onEffects,
		d: onSelfMsg,
		e: cmdMap,
		f: subMap
	};
}


function _Platform_instantiateManager(info, sendToApp)
{
	var router = {
		g: sendToApp,
		h: undefined
	};

	var onEffects = info.c;
	var onSelfMsg = info.d;
	var cmdMap = info.e;
	var subMap = info.f;

	function loop(state)
	{
		return A2(_Scheduler_andThen, loop, _Scheduler_receive(function(msg)
		{
			var value = msg.a;

			if (msg.$ === 0)
			{
				return A3(onSelfMsg, router, value, state);
			}

			return cmdMap && subMap
				? A4(onEffects, router, value.i, value.j, state)
				: A3(onEffects, router, cmdMap ? value.i : value.j, state);
		}));
	}

	return router.h = _Scheduler_rawSpawn(A2(_Scheduler_andThen, loop, info.b));
}



// ROUTING


var _Platform_sendToApp = F2(function(router, msg)
{
	return _Scheduler_binding(function(callback)
	{
		router.g(msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


var _Platform_sendToSelf = F2(function(router, msg)
{
	return A2(_Scheduler_send, router.h, {
		$: 0,
		a: msg
	});
});



// BAGS


function _Platform_leaf(home)
{
	return function(value)
	{
		return {
			$: 1,
			k: home,
			l: value
		};
	};
}


function _Platform_batch(list)
{
	return {
		$: 2,
		m: list
	};
}


var _Platform_map = F2(function(tagger, bag)
{
	return {
		$: 3,
		n: tagger,
		o: bag
	}
});



// PIPE BAGS INTO EFFECT MANAGERS
//
// Effects must be queued!
//
// Say your init contains a synchronous command, like Time.now or Time.here
//
//   - This will produce a batch of effects (FX_1)
//   - The synchronous task triggers the subsequent `update` call
//   - This will produce a batch of effects (FX_2)
//
// If we just start dispatching FX_2, subscriptions from FX_2 can be processed
// before subscriptions from FX_1. No good! Earlier versions of this code had
// this problem, leading to these reports:
//
//   https://github.com/elm/core/issues/980
//   https://github.com/elm/core/pull/981
//   https://github.com/elm/compiler/issues/1776
//
// The queue is necessary to avoid ordering issues for synchronous commands.


// Why use true/false here? Why not just check the length of the queue?
// The goal is to detect "are we currently dispatching effects?" If we
// are, we need to bail and let the ongoing while loop handle things.
//
// Now say the queue has 1 element. When we dequeue the final element,
// the queue will be empty, but we are still actively dispatching effects.
// So you could get queue jumping in a really tricky category of cases.
//
var _Platform_effectsQueue = [];
var _Platform_effectsActive = false;


function _Platform_enqueueEffects(managers, cmdBag, subBag)
{
	_Platform_effectsQueue.push({ p: managers, q: cmdBag, r: subBag });

	if (_Platform_effectsActive) return;

	_Platform_effectsActive = true;
	for (var fx; fx = _Platform_effectsQueue.shift(); )
	{
		_Platform_dispatchEffects(fx.p, fx.q, fx.r);
	}
	_Platform_effectsActive = false;
}


function _Platform_dispatchEffects(managers, cmdBag, subBag)
{
	var effectsDict = {};
	_Platform_gatherEffects(true, cmdBag, effectsDict, null);
	_Platform_gatherEffects(false, subBag, effectsDict, null);

	for (var home in managers)
	{
		_Scheduler_rawSend(managers[home], {
			$: 'fx',
			a: effectsDict[home] || { i: _List_Nil, j: _List_Nil }
		});
	}
}


function _Platform_gatherEffects(isCmd, bag, effectsDict, taggers)
{
	switch (bag.$)
	{
		case 1:
			var home = bag.k;
			var effect = _Platform_toEffect(isCmd, home, taggers, bag.l);
			effectsDict[home] = _Platform_insert(isCmd, effect, effectsDict[home]);
			return;

		case 2:
			for (var list = bag.m; list.b; list = list.b) // WHILE_CONS
			{
				_Platform_gatherEffects(isCmd, list.a, effectsDict, taggers);
			}
			return;

		case 3:
			_Platform_gatherEffects(isCmd, bag.o, effectsDict, {
				s: bag.n,
				t: taggers
			});
			return;
	}
}


function _Platform_toEffect(isCmd, home, taggers, value)
{
	function applyTaggers(x)
	{
		for (var temp = taggers; temp; temp = temp.t)
		{
			x = temp.s(x);
		}
		return x;
	}

	var map = isCmd
		? _Platform_effectManagers[home].e
		: _Platform_effectManagers[home].f;

	return A2(map, applyTaggers, value)
}


function _Platform_insert(isCmd, newEffect, effects)
{
	effects = effects || { i: _List_Nil, j: _List_Nil };

	isCmd
		? (effects.i = _List_Cons(newEffect, effects.i))
		: (effects.j = _List_Cons(newEffect, effects.j));

	return effects;
}



// PORTS


function _Platform_checkPortName(name)
{
	if (_Platform_effectManagers[name])
	{
		_Debug_crash(3, name)
	}
}



// OUTGOING PORTS


function _Platform_outgoingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		e: _Platform_outgoingPortMap,
		u: converter,
		a: _Platform_setupOutgoingPort
	};
	return _Platform_leaf(name);
}


var _Platform_outgoingPortMap = F2(function(tagger, value) { return value; });


function _Platform_setupOutgoingPort(name)
{
	var subs = [];
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Process_sleep(0);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, cmdList, state)
	{
		for ( ; cmdList.b; cmdList = cmdList.b) // WHILE_CONS
		{
			// grab a separate reference to subs in case unsubscribe is called
			var currentSubs = subs;
			var value = _Json_unwrap(converter(cmdList.a));
			for (var i = 0; i < currentSubs.length; i++)
			{
				currentSubs[i](value);
			}
		}
		return init;
	});

	// PUBLIC API

	function subscribe(callback)
	{
		subs.push(callback);
	}

	function unsubscribe(callback)
	{
		// copy subs into a new array in case unsubscribe is called within a
		// subscribed callback
		subs = subs.slice();
		var index = subs.indexOf(callback);
		if (index >= 0)
		{
			subs.splice(index, 1);
		}
	}

	return {
		subscribe: subscribe,
		unsubscribe: unsubscribe
	};
}



// INCOMING PORTS


function _Platform_incomingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		f: _Platform_incomingPortMap,
		u: converter,
		a: _Platform_setupIncomingPort
	};
	return _Platform_leaf(name);
}


var _Platform_incomingPortMap = F2(function(tagger, finalTagger)
{
	return function(value)
	{
		return tagger(finalTagger(value));
	};
});


function _Platform_setupIncomingPort(name, sendToApp)
{
	var subs = _List_Nil;
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Scheduler_succeed(null);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, subList, state)
	{
		subs = subList;
		return init;
	});

	// PUBLIC API

	function send(incomingValue)
	{
		var result = A2(_Json_run, converter, _Json_wrap(incomingValue));

		$elm$core$Result$isOk(result) || _Debug_crash(4, name, result.a);

		var value = result.a;
		for (var temp = subs; temp.b; temp = temp.b) // WHILE_CONS
		{
			sendToApp(temp.a(value));
		}
	}

	return { send: send };
}



// EXPORT ELM MODULES
//
// Have DEBUG and PROD versions so that we can (1) give nicer errors in
// debug mode and (2) not pay for the bits needed for that in prod mode.
//


function _Platform_export(exports)
{
	scope['Elm']
		? _Platform_mergeExportsProd(scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsProd(obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6)
				: _Platform_mergeExportsProd(obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}


function _Platform_export_UNUSED(exports)
{
	scope['Elm']
		? _Platform_mergeExportsDebug('Elm', scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsDebug(moduleName, obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6, moduleName)
				: _Platform_mergeExportsDebug(moduleName + '.' + name, obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}




// HELPERS


var _VirtualDom_divertHrefToApp;

var _VirtualDom_doc = typeof document !== 'undefined' ? document : {};


function _VirtualDom_appendChild(parent, child)
{
	parent.appendChild(child);
}

var _VirtualDom_init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	/**/
	var node = args['node'];
	//*/
	/**_UNUSED/
	var node = args && args['node'] ? args['node'] : _Debug_crash(0);
	//*/

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});



// TEXT


function _VirtualDom_text(string)
{
	return {
		$: 0,
		a: string
	};
}



// NODE


var _VirtualDom_nodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 1,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_node = _VirtualDom_nodeNS(undefined);



// KEYED NODE


var _VirtualDom_keyedNodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 2,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_keyedNode = _VirtualDom_keyedNodeNS(undefined);



// CUSTOM


function _VirtualDom_custom(factList, model, render, diff)
{
	return {
		$: 3,
		d: _VirtualDom_organizeFacts(factList),
		g: model,
		h: render,
		i: diff
	};
}



// MAP


var _VirtualDom_map = F2(function(tagger, node)
{
	return {
		$: 4,
		j: tagger,
		k: node,
		b: 1 + (node.b || 0)
	};
});



// LAZY


function _VirtualDom_thunk(refs, thunk)
{
	return {
		$: 5,
		l: refs,
		m: thunk,
		k: undefined
	};
}

var _VirtualDom_lazy = F2(function(func, a)
{
	return _VirtualDom_thunk([func, a], function() {
		return func(a);
	});
});

var _VirtualDom_lazy2 = F3(function(func, a, b)
{
	return _VirtualDom_thunk([func, a, b], function() {
		return A2(func, a, b);
	});
});

var _VirtualDom_lazy3 = F4(function(func, a, b, c)
{
	return _VirtualDom_thunk([func, a, b, c], function() {
		return A3(func, a, b, c);
	});
});

var _VirtualDom_lazy4 = F5(function(func, a, b, c, d)
{
	return _VirtualDom_thunk([func, a, b, c, d], function() {
		return A4(func, a, b, c, d);
	});
});

var _VirtualDom_lazy5 = F6(function(func, a, b, c, d, e)
{
	return _VirtualDom_thunk([func, a, b, c, d, e], function() {
		return A5(func, a, b, c, d, e);
	});
});

var _VirtualDom_lazy6 = F7(function(func, a, b, c, d, e, f)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f], function() {
		return A6(func, a, b, c, d, e, f);
	});
});

var _VirtualDom_lazy7 = F8(function(func, a, b, c, d, e, f, g)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g], function() {
		return A7(func, a, b, c, d, e, f, g);
	});
});

var _VirtualDom_lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});



// FACTS


var _VirtualDom_on = F2(function(key, handler)
{
	return {
		$: 'a0',
		n: key,
		o: handler
	};
});
var _VirtualDom_style = F2(function(key, value)
{
	return {
		$: 'a1',
		n: key,
		o: value
	};
});
var _VirtualDom_property = F2(function(key, value)
{
	return {
		$: 'a2',
		n: key,
		o: value
	};
});
var _VirtualDom_attribute = F2(function(key, value)
{
	return {
		$: 'a3',
		n: key,
		o: value
	};
});
var _VirtualDom_attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a4',
		n: key,
		o: { f: namespace, o: value }
	};
});



// XSS ATTACK VECTOR CHECKS
//
// For some reason, tabs can appear in href protocols and it still works.
// So '\tjava\tSCRIPT:alert("!!!")' and 'javascript:alert("!!!")' are the same
// in practice. That is why _VirtualDom_RE_js and _VirtualDom_RE_js_html look
// so freaky.
//
// Pulling the regular expressions out to the top level gives a slight speed
// boost in small benchmarks (4-10%) but hoisting values to reduce allocation
// can be unpredictable in large programs where JIT may have a harder time with
// functions are not fully self-contained. The benefit is more that the js and
// js_html ones are so weird that I prefer to see them near each other.


var _VirtualDom_RE_script = /^script$/i;
var _VirtualDom_RE_on_formAction = /^(on|formAction$)/i;
var _VirtualDom_RE_js = /^\s*j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i;
var _VirtualDom_RE_js_html = /^\s*(j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:|d\s*a\s*t\s*a\s*:\s*t\s*e\s*x\s*t\s*\/\s*h\s*t\s*m\s*l\s*(,|;))/i;


function _VirtualDom_noScript(tag)
{
	return _VirtualDom_RE_script.test(tag) ? 'p' : tag;
}

function _VirtualDom_noOnOrFormAction(key)
{
	return _VirtualDom_RE_on_formAction.test(key) ? 'data-' + key : key;
}

function _VirtualDom_noInnerHtmlOrFormAction(key)
{
	return key == 'innerHTML' || key == 'formAction' ? 'data-' + key : key;
}

function _VirtualDom_noJavaScriptUri(value)
{
	return _VirtualDom_RE_js.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlUri(value)
{
	return _VirtualDom_RE_js_html.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlJson(value)
{
	return (typeof _Json_unwrap(value) === 'string' && _VirtualDom_RE_js_html.test(_Json_unwrap(value)))
		? _Json_wrap(
			/**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		) : value;
}



// MAP FACTS


var _VirtualDom_mapAttribute = F2(function(func, attr)
{
	return (attr.$ === 'a0')
		? A2(_VirtualDom_on, attr.n, _VirtualDom_mapHandler(func, attr.o))
		: attr;
});

function _VirtualDom_mapHandler(func, handler)
{
	var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

	// 0 = Normal
	// 1 = MayStopPropagation
	// 2 = MayPreventDefault
	// 3 = Custom

	return {
		$: handler.$,
		a:
			!tag
				? A2($elm$json$Json$Decode$map, func, handler.a)
				:
			A3($elm$json$Json$Decode$map2,
				tag < 3
					? _VirtualDom_mapEventTuple
					: _VirtualDom_mapEventRecord,
				$elm$json$Json$Decode$succeed(func),
				handler.a
			)
	};
}

var _VirtualDom_mapEventTuple = F2(function(func, tuple)
{
	return _Utils_Tuple2(func(tuple.a), tuple.b);
});

var _VirtualDom_mapEventRecord = F2(function(func, record)
{
	return {
		ay: func(record.ay),
		dG: record.dG,
		dt: record.dt
	}
});



// ORGANIZE FACTS


function _VirtualDom_organizeFacts(factList)
{
	for (var facts = {}; factList.b; factList = factList.b) // WHILE_CONS
	{
		var entry = factList.a;

		var tag = entry.$;
		var key = entry.n;
		var value = entry.o;

		if (tag === 'a2')
		{
			(key === 'className')
				? _VirtualDom_addClass(facts, key, _Json_unwrap(value))
				: facts[key] = _Json_unwrap(value);

			continue;
		}

		var subFacts = facts[tag] || (facts[tag] = {});
		(tag === 'a3' && key === 'class')
			? _VirtualDom_addClass(subFacts, key, value)
			: subFacts[key] = value;
	}

	return facts;
}

function _VirtualDom_addClass(object, key, newClass)
{
	var classes = object[key];
	object[key] = classes ? classes + ' ' + newClass : newClass;
}



// RENDER


function _VirtualDom_render(vNode, eventNode)
{
	var tag = vNode.$;

	if (tag === 5)
	{
		return _VirtualDom_render(vNode.k || (vNode.k = vNode.m()), eventNode);
	}

	if (tag === 0)
	{
		return _VirtualDom_doc.createTextNode(vNode.a);
	}

	if (tag === 4)
	{
		var subNode = vNode.k;
		var tagger = vNode.j;

		while (subNode.$ === 4)
		{
			typeof tagger !== 'object'
				? tagger = [tagger, subNode.j]
				: tagger.push(subNode.j);

			subNode = subNode.k;
		}

		var subEventRoot = { j: tagger, p: eventNode };
		var domNode = _VirtualDom_render(subNode, subEventRoot);
		domNode.elm_event_node_ref = subEventRoot;
		return domNode;
	}

	if (tag === 3)
	{
		var domNode = vNode.h(vNode.g);
		_VirtualDom_applyFacts(domNode, eventNode, vNode.d);
		return domNode;
	}

	// at this point `tag` must be 1 or 2

	var domNode = vNode.f
		? _VirtualDom_doc.createElementNS(vNode.f, vNode.c)
		: _VirtualDom_doc.createElement(vNode.c);

	if (_VirtualDom_divertHrefToApp && vNode.c == 'a')
	{
		domNode.addEventListener('click', _VirtualDom_divertHrefToApp(domNode));
	}

	_VirtualDom_applyFacts(domNode, eventNode, vNode.d);

	for (var kids = vNode.e, i = 0; i < kids.length; i++)
	{
		_VirtualDom_appendChild(domNode, _VirtualDom_render(tag === 1 ? kids[i] : kids[i].b, eventNode));
	}

	return domNode;
}



// APPLY FACTS


function _VirtualDom_applyFacts(domNode, eventNode, facts)
{
	for (var key in facts)
	{
		var value = facts[key];

		key === 'a1'
			? _VirtualDom_applyStyles(domNode, value)
			:
		key === 'a0'
			? _VirtualDom_applyEvents(domNode, eventNode, value)
			:
		key === 'a3'
			? _VirtualDom_applyAttrs(domNode, value)
			:
		key === 'a4'
			? _VirtualDom_applyAttrsNS(domNode, value)
			:
		((key !== 'value' && key !== 'checked') || domNode[key] !== value) && (domNode[key] = value);
	}
}



// APPLY STYLES


function _VirtualDom_applyStyles(domNode, styles)
{
	var domNodeStyle = domNode.style;

	for (var key in styles)
	{
		domNodeStyle[key] = styles[key];
	}
}



// APPLY ATTRS


function _VirtualDom_applyAttrs(domNode, attrs)
{
	for (var key in attrs)
	{
		var value = attrs[key];
		typeof value !== 'undefined'
			? domNode.setAttribute(key, value)
			: domNode.removeAttribute(key);
	}
}



// APPLY NAMESPACED ATTRS


function _VirtualDom_applyAttrsNS(domNode, nsAttrs)
{
	for (var key in nsAttrs)
	{
		var pair = nsAttrs[key];
		var namespace = pair.f;
		var value = pair.o;

		typeof value !== 'undefined'
			? domNode.setAttributeNS(namespace, key, value)
			: domNode.removeAttributeNS(namespace, key);
	}
}



// APPLY EVENTS


function _VirtualDom_applyEvents(domNode, eventNode, events)
{
	var allCallbacks = domNode.elmFs || (domNode.elmFs = {});

	for (var key in events)
	{
		var newHandler = events[key];
		var oldCallback = allCallbacks[key];

		if (!newHandler)
		{
			domNode.removeEventListener(key, oldCallback);
			allCallbacks[key] = undefined;
			continue;
		}

		if (oldCallback)
		{
			var oldHandler = oldCallback.q;
			if (oldHandler.$ === newHandler.$)
			{
				oldCallback.q = newHandler;
				continue;
			}
			domNode.removeEventListener(key, oldCallback);
		}

		oldCallback = _VirtualDom_makeCallback(eventNode, newHandler);
		domNode.addEventListener(key, oldCallback,
			_VirtualDom_passiveSupported
			&& { passive: $elm$virtual_dom$VirtualDom$toHandlerInt(newHandler) < 2 }
		);
		allCallbacks[key] = oldCallback;
	}
}



// PASSIVE EVENTS


var _VirtualDom_passiveSupported;

try
{
	window.addEventListener('t', null, Object.defineProperty({}, 'passive', {
		get: function() { _VirtualDom_passiveSupported = true; }
	}));
}
catch(e) {}



// EVENT HANDLERS


function _VirtualDom_makeCallback(eventNode, initialHandler)
{
	function callback(event)
	{
		var handler = callback.q;
		var result = _Json_runHelp(handler.a, event);

		if (!$elm$core$Result$isOk(result))
		{
			return;
		}

		var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

		// 0 = Normal
		// 1 = MayStopPropagation
		// 2 = MayPreventDefault
		// 3 = Custom

		var value = result.a;
		var message = !tag ? value : tag < 3 ? value.a : value.ay;
		var stopPropagation = tag == 1 ? value.b : tag == 3 && value.dG;
		var currentEventNode = (
			stopPropagation && event.stopPropagation(),
			(tag == 2 ? value.b : tag == 3 && value.dt) && event.preventDefault(),
			eventNode
		);
		var tagger;
		var i;
		while (tagger = currentEventNode.j)
		{
			if (typeof tagger == 'function')
			{
				message = tagger(message);
			}
			else
			{
				for (var i = tagger.length; i--; )
				{
					message = tagger[i](message);
				}
			}
			currentEventNode = currentEventNode.p;
		}
		currentEventNode(message, stopPropagation); // stopPropagation implies isSync
	}

	callback.q = initialHandler;

	return callback;
}

function _VirtualDom_equalEvents(x, y)
{
	return x.$ == y.$ && _Json_equality(x.a, y.a);
}



// DIFF


// TODO: Should we do patches like in iOS?
//
// type Patch
//   = At Int Patch
//   | Batch (List Patch)
//   | Change ...
//
// How could it not be better?
//
function _VirtualDom_diff(x, y)
{
	var patches = [];
	_VirtualDom_diffHelp(x, y, patches, 0);
	return patches;
}


function _VirtualDom_pushPatch(patches, type, index, data)
{
	var patch = {
		$: type,
		r: index,
		s: data,
		t: undefined,
		u: undefined
	};
	patches.push(patch);
	return patch;
}


function _VirtualDom_diffHelp(x, y, patches, index)
{
	if (x === y)
	{
		return;
	}

	var xType = x.$;
	var yType = y.$;

	// Bail if you run into different types of nodes. Implies that the
	// structure has changed significantly and it's not worth a diff.
	if (xType !== yType)
	{
		if (xType === 1 && yType === 2)
		{
			y = _VirtualDom_dekey(y);
			yType = 1;
		}
		else
		{
			_VirtualDom_pushPatch(patches, 0, index, y);
			return;
		}
	}

	// Now we know that both nodes are the same $.
	switch (yType)
	{
		case 5:
			var xRefs = x.l;
			var yRefs = y.l;
			var i = xRefs.length;
			var same = i === yRefs.length;
			while (same && i--)
			{
				same = xRefs[i] === yRefs[i];
			}
			if (same)
			{
				y.k = x.k;
				return;
			}
			y.k = y.m();
			var subPatches = [];
			_VirtualDom_diffHelp(x.k, y.k, subPatches, 0);
			subPatches.length > 0 && _VirtualDom_pushPatch(patches, 1, index, subPatches);
			return;

		case 4:
			// gather nested taggers
			var xTaggers = x.j;
			var yTaggers = y.j;
			var nesting = false;

			var xSubNode = x.k;
			while (xSubNode.$ === 4)
			{
				nesting = true;

				typeof xTaggers !== 'object'
					? xTaggers = [xTaggers, xSubNode.j]
					: xTaggers.push(xSubNode.j);

				xSubNode = xSubNode.k;
			}

			var ySubNode = y.k;
			while (ySubNode.$ === 4)
			{
				nesting = true;

				typeof yTaggers !== 'object'
					? yTaggers = [yTaggers, ySubNode.j]
					: yTaggers.push(ySubNode.j);

				ySubNode = ySubNode.k;
			}

			// Just bail if different numbers of taggers. This implies the
			// structure of the virtual DOM has changed.
			if (nesting && xTaggers.length !== yTaggers.length)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			// check if taggers are "the same"
			if (nesting ? !_VirtualDom_pairwiseRefEqual(xTaggers, yTaggers) : xTaggers !== yTaggers)
			{
				_VirtualDom_pushPatch(patches, 2, index, yTaggers);
			}

			// diff everything below the taggers
			_VirtualDom_diffHelp(xSubNode, ySubNode, patches, index + 1);
			return;

		case 0:
			if (x.a !== y.a)
			{
				_VirtualDom_pushPatch(patches, 3, index, y.a);
			}
			return;

		case 1:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKids);
			return;

		case 2:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKeyedKids);
			return;

		case 3:
			if (x.h !== y.h)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
			factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

			var patch = y.i(x.g, y.g);
			patch && _VirtualDom_pushPatch(patches, 5, index, patch);

			return;
	}
}

// assumes the incoming arrays are the same length
function _VirtualDom_pairwiseRefEqual(as, bs)
{
	for (var i = 0; i < as.length; i++)
	{
		if (as[i] !== bs[i])
		{
			return false;
		}
	}

	return true;
}

function _VirtualDom_diffNodes(x, y, patches, index, diffKids)
{
	// Bail if obvious indicators have changed. Implies more serious
	// structural changes such that it's not worth it to diff.
	if (x.c !== y.c || x.f !== y.f)
	{
		_VirtualDom_pushPatch(patches, 0, index, y);
		return;
	}

	var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
	factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

	diffKids(x, y, patches, index);
}



// DIFF FACTS


// TODO Instead of creating a new diff object, it's possible to just test if
// there *is* a diff. During the actual patch, do the diff again and make the
// modifications directly. This way, there's no new allocations. Worth it?
function _VirtualDom_diffFacts(x, y, category)
{
	var diff;

	// look for changes and removals
	for (var xKey in x)
	{
		if (xKey === 'a1' || xKey === 'a0' || xKey === 'a3' || xKey === 'a4')
		{
			var subDiff = _VirtualDom_diffFacts(x[xKey], y[xKey] || {}, xKey);
			if (subDiff)
			{
				diff = diff || {};
				diff[xKey] = subDiff;
			}
			continue;
		}

		// remove if not in the new facts
		if (!(xKey in y))
		{
			diff = diff || {};
			diff[xKey] =
				!category
					? (typeof x[xKey] === 'string' ? '' : null)
					:
				(category === 'a1')
					? ''
					:
				(category === 'a0' || category === 'a3')
					? undefined
					:
				{ f: x[xKey].f, o: undefined };

			continue;
		}

		var xValue = x[xKey];
		var yValue = y[xKey];

		// reference equal, so don't worry about it
		if (xValue === yValue && xKey !== 'value' && xKey !== 'checked'
			|| category === 'a0' && _VirtualDom_equalEvents(xValue, yValue))
		{
			continue;
		}

		diff = diff || {};
		diff[xKey] = yValue;
	}

	// add new stuff
	for (var yKey in y)
	{
		if (!(yKey in x))
		{
			diff = diff || {};
			diff[yKey] = y[yKey];
		}
	}

	return diff;
}



// DIFF KIDS


function _VirtualDom_diffKids(xParent, yParent, patches, index)
{
	var xKids = xParent.e;
	var yKids = yParent.e;

	var xLen = xKids.length;
	var yLen = yKids.length;

	// FIGURE OUT IF THERE ARE INSERTS OR REMOVALS

	if (xLen > yLen)
	{
		_VirtualDom_pushPatch(patches, 6, index, {
			v: yLen,
			i: xLen - yLen
		});
	}
	else if (xLen < yLen)
	{
		_VirtualDom_pushPatch(patches, 7, index, {
			v: xLen,
			e: yKids
		});
	}

	// PAIRWISE DIFF EVERYTHING ELSE

	for (var minLen = xLen < yLen ? xLen : yLen, i = 0; i < minLen; i++)
	{
		var xKid = xKids[i];
		_VirtualDom_diffHelp(xKid, yKids[i], patches, ++index);
		index += xKid.b || 0;
	}
}



// KEYED DIFF


function _VirtualDom_diffKeyedKids(xParent, yParent, patches, rootIndex)
{
	var localPatches = [];

	var changes = {}; // Dict String Entry
	var inserts = []; // Array { index : Int, entry : Entry }
	// type Entry = { tag : String, vnode : VNode, index : Int, data : _ }

	var xKids = xParent.e;
	var yKids = yParent.e;
	var xLen = xKids.length;
	var yLen = yKids.length;
	var xIndex = 0;
	var yIndex = 0;

	var index = rootIndex;

	while (xIndex < xLen && yIndex < yLen)
	{
		var x = xKids[xIndex];
		var y = yKids[yIndex];

		var xKey = x.a;
		var yKey = y.a;
		var xNode = x.b;
		var yNode = y.b;

		var newMatch = undefined;
		var oldMatch = undefined;

		// check if keys match

		if (xKey === yKey)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNode, localPatches, index);
			index += xNode.b || 0;

			xIndex++;
			yIndex++;
			continue;
		}

		// look ahead 1 to detect insertions and removals.

		var xNext = xKids[xIndex + 1];
		var yNext = yKids[yIndex + 1];

		if (xNext)
		{
			var xNextKey = xNext.a;
			var xNextNode = xNext.b;
			oldMatch = yKey === xNextKey;
		}

		if (yNext)
		{
			var yNextKey = yNext.a;
			var yNextNode = yNext.b;
			newMatch = xKey === yNextKey;
		}


		// swap x and y
		if (newMatch && oldMatch)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			_VirtualDom_insertNode(changes, localPatches, xKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNextNode, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		// insert y
		if (newMatch)
		{
			index++;
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			index += xNode.b || 0;

			xIndex += 1;
			yIndex += 2;
			continue;
		}

		// remove x
		if (oldMatch)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 1;
			continue;
		}

		// remove x, insert y
		if (xNext && xNextKey === yNextKey)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNextNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		break;
	}

	// eat up any remaining nodes with removeNode and insertNode

	while (xIndex < xLen)
	{
		index++;
		var x = xKids[xIndex];
		var xNode = x.b;
		_VirtualDom_removeNode(changes, localPatches, x.a, xNode, index);
		index += xNode.b || 0;
		xIndex++;
	}

	while (yIndex < yLen)
	{
		var endInserts = endInserts || [];
		var y = yKids[yIndex];
		_VirtualDom_insertNode(changes, localPatches, y.a, y.b, undefined, endInserts);
		yIndex++;
	}

	if (localPatches.length > 0 || inserts.length > 0 || endInserts)
	{
		_VirtualDom_pushPatch(patches, 8, rootIndex, {
			w: localPatches,
			x: inserts,
			y: endInserts
		});
	}
}



// CHANGES FROM KEYED DIFF


var _VirtualDom_POSTFIX = '_elmW6BL';


function _VirtualDom_insertNode(changes, localPatches, key, vnode, yIndex, inserts)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		entry = {
			c: 0,
			z: vnode,
			r: yIndex,
			s: undefined
		};

		inserts.push({ r: yIndex, A: entry });
		changes[key] = entry;

		return;
	}

	// this key was removed earlier, a match!
	if (entry.c === 1)
	{
		inserts.push({ r: yIndex, A: entry });

		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(entry.z, vnode, subPatches, entry.r);
		entry.r = yIndex;
		entry.s.s = {
			w: subPatches,
			A: entry
		};

		return;
	}

	// this key has already been inserted or moved, a duplicate!
	_VirtualDom_insertNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, yIndex, inserts);
}


function _VirtualDom_removeNode(changes, localPatches, key, vnode, index)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		var patch = _VirtualDom_pushPatch(localPatches, 9, index, undefined);

		changes[key] = {
			c: 1,
			z: vnode,
			r: index,
			s: patch
		};

		return;
	}

	// this key was inserted earlier, a match!
	if (entry.c === 0)
	{
		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(vnode, entry.z, subPatches, index);

		_VirtualDom_pushPatch(localPatches, 9, index, {
			w: subPatches,
			A: entry
		});

		return;
	}

	// this key has already been removed or moved, a duplicate!
	_VirtualDom_removeNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, index);
}



// ADD DOM NODES
//
// Each DOM node has an "index" assigned in order of traversal. It is important
// to minimize our crawl over the actual DOM, so these indexes (along with the
// descendantsCount of virtual nodes) let us skip touching entire subtrees of
// the DOM if we know there are no patches there.


function _VirtualDom_addDomNodes(domNode, vNode, patches, eventNode)
{
	_VirtualDom_addDomNodesHelp(domNode, vNode, patches, 0, 0, vNode.b, eventNode);
}


// assumes `patches` is non-empty and indexes increase monotonically.
function _VirtualDom_addDomNodesHelp(domNode, vNode, patches, i, low, high, eventNode)
{
	var patch = patches[i];
	var index = patch.r;

	while (index === low)
	{
		var patchType = patch.$;

		if (patchType === 1)
		{
			_VirtualDom_addDomNodes(domNode, vNode.k, patch.s, eventNode);
		}
		else if (patchType === 8)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var subPatches = patch.s.w;
			if (subPatches.length > 0)
			{
				_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
			}
		}
		else if (patchType === 9)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var data = patch.s;
			if (data)
			{
				data.A.s = domNode;
				var subPatches = data.w;
				if (subPatches.length > 0)
				{
					_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
				}
			}
		}
		else
		{
			patch.t = domNode;
			patch.u = eventNode;
		}

		i++;

		if (!(patch = patches[i]) || (index = patch.r) > high)
		{
			return i;
		}
	}

	var tag = vNode.$;

	if (tag === 4)
	{
		var subNode = vNode.k;

		while (subNode.$ === 4)
		{
			subNode = subNode.k;
		}

		return _VirtualDom_addDomNodesHelp(domNode, subNode, patches, i, low + 1, high, domNode.elm_event_node_ref);
	}

	// tag must be 1 or 2 at this point

	var vKids = vNode.e;
	var childNodes = domNode.childNodes;
	for (var j = 0; j < vKids.length; j++)
	{
		low++;
		var vKid = tag === 1 ? vKids[j] : vKids[j].b;
		var nextLow = low + (vKid.b || 0);
		if (low <= index && index <= nextLow)
		{
			i = _VirtualDom_addDomNodesHelp(childNodes[j], vKid, patches, i, low, nextLow, eventNode);
			if (!(patch = patches[i]) || (index = patch.r) > high)
			{
				return i;
			}
		}
		low = nextLow;
	}
	return i;
}



// APPLY PATCHES


function _VirtualDom_applyPatches(rootDomNode, oldVirtualNode, patches, eventNode)
{
	if (patches.length === 0)
	{
		return rootDomNode;
	}

	_VirtualDom_addDomNodes(rootDomNode, oldVirtualNode, patches, eventNode);
	return _VirtualDom_applyPatchesHelp(rootDomNode, patches);
}

function _VirtualDom_applyPatchesHelp(rootDomNode, patches)
{
	for (var i = 0; i < patches.length; i++)
	{
		var patch = patches[i];
		var localDomNode = patch.t
		var newNode = _VirtualDom_applyPatch(localDomNode, patch);
		if (localDomNode === rootDomNode)
		{
			rootDomNode = newNode;
		}
	}
	return rootDomNode;
}

function _VirtualDom_applyPatch(domNode, patch)
{
	switch (patch.$)
	{
		case 0:
			return _VirtualDom_applyPatchRedraw(domNode, patch.s, patch.u);

		case 4:
			_VirtualDom_applyFacts(domNode, patch.u, patch.s);
			return domNode;

		case 3:
			domNode.replaceData(0, domNode.length, patch.s);
			return domNode;

		case 1:
			return _VirtualDom_applyPatchesHelp(domNode, patch.s);

		case 2:
			if (domNode.elm_event_node_ref)
			{
				domNode.elm_event_node_ref.j = patch.s;
			}
			else
			{
				domNode.elm_event_node_ref = { j: patch.s, p: patch.u };
			}
			return domNode;

		case 6:
			var data = patch.s;
			for (var i = 0; i < data.i; i++)
			{
				domNode.removeChild(domNode.childNodes[data.v]);
			}
			return domNode;

		case 7:
			var data = patch.s;
			var kids = data.e;
			var i = data.v;
			var theEnd = domNode.childNodes[i];
			for (; i < kids.length; i++)
			{
				domNode.insertBefore(_VirtualDom_render(kids[i], patch.u), theEnd);
			}
			return domNode;

		case 9:
			var data = patch.s;
			if (!data)
			{
				domNode.parentNode.removeChild(domNode);
				return domNode;
			}
			var entry = data.A;
			if (typeof entry.r !== 'undefined')
			{
				domNode.parentNode.removeChild(domNode);
			}
			entry.s = _VirtualDom_applyPatchesHelp(domNode, data.w);
			return domNode;

		case 8:
			return _VirtualDom_applyPatchReorder(domNode, patch);

		case 5:
			return patch.s(domNode);

		default:
			_Debug_crash(10); // 'Ran into an unknown patch!'
	}
}


function _VirtualDom_applyPatchRedraw(domNode, vNode, eventNode)
{
	var parentNode = domNode.parentNode;
	var newNode = _VirtualDom_render(vNode, eventNode);

	if (!newNode.elm_event_node_ref)
	{
		newNode.elm_event_node_ref = domNode.elm_event_node_ref;
	}

	if (parentNode && newNode !== domNode)
	{
		parentNode.replaceChild(newNode, domNode);
	}
	return newNode;
}


function _VirtualDom_applyPatchReorder(domNode, patch)
{
	var data = patch.s;

	// remove end inserts
	var frag = _VirtualDom_applyPatchReorderEndInsertsHelp(data.y, patch);

	// removals
	domNode = _VirtualDom_applyPatchesHelp(domNode, data.w);

	// inserts
	var inserts = data.x;
	for (var i = 0; i < inserts.length; i++)
	{
		var insert = inserts[i];
		var entry = insert.A;
		var node = entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u);
		domNode.insertBefore(node, domNode.childNodes[insert.r]);
	}

	// add end inserts
	if (frag)
	{
		_VirtualDom_appendChild(domNode, frag);
	}

	return domNode;
}


function _VirtualDom_applyPatchReorderEndInsertsHelp(endInserts, patch)
{
	if (!endInserts)
	{
		return;
	}

	var frag = _VirtualDom_doc.createDocumentFragment();
	for (var i = 0; i < endInserts.length; i++)
	{
		var insert = endInserts[i];
		var entry = insert.A;
		_VirtualDom_appendChild(frag, entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u)
		);
	}
	return frag;
}


function _VirtualDom_virtualize(node)
{
	// TEXT NODES

	if (node.nodeType === 3)
	{
		return _VirtualDom_text(node.textContent);
	}


	// WEIRD NODES

	if (node.nodeType !== 1)
	{
		return _VirtualDom_text('');
	}


	// ELEMENT NODES

	var attrList = _List_Nil;
	var attrs = node.attributes;
	for (var i = attrs.length; i--; )
	{
		var attr = attrs[i];
		var name = attr.name;
		var value = attr.value;
		attrList = _List_Cons( A2(_VirtualDom_attribute, name, value), attrList );
	}

	var tag = node.tagName.toLowerCase();
	var kidList = _List_Nil;
	var kids = node.childNodes;

	for (var i = kids.length; i--; )
	{
		kidList = _List_Cons(_VirtualDom_virtualize(kids[i]), kidList);
	}
	return A3(_VirtualDom_node, tag, attrList, kidList);
}

function _VirtualDom_dekey(keyedNode)
{
	var keyedKids = keyedNode.e;
	var len = keyedKids.length;
	var kids = new Array(len);
	for (var i = 0; i < len; i++)
	{
		kids[i] = keyedKids[i].b;
	}

	return {
		$: 1,
		c: keyedNode.c,
		d: keyedNode.d,
		e: kids,
		f: keyedNode.f,
		b: keyedNode.b
	};
}




// ELEMENT


var _Debugger_element;

var _Browser_element = _Debugger_element || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.fT,
		impl.gC,
		impl.gt,
		function(sendToApp, initialModel) {
			var view = impl.gE;
			/**/
			var domNode = args['node'];
			//*/
			/**_UNUSED/
			var domNode = args && args['node'] ? args['node'] : _Debug_crash(0);
			//*/
			var currNode = _VirtualDom_virtualize(domNode);

			return _Browser_makeAnimator(initialModel, function(model)
			{
				var nextNode = view(model);
				var patches = _VirtualDom_diff(currNode, nextNode);
				domNode = _VirtualDom_applyPatches(domNode, currNode, patches, sendToApp);
				currNode = nextNode;
			});
		}
	);
});



// DOCUMENT


var _Debugger_document;

var _Browser_document = _Debugger_document || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.fT,
		impl.gC,
		impl.gt,
		function(sendToApp, initialModel) {
			var divertHrefToApp = impl.dz && impl.dz(sendToApp)
			var view = impl.gE;
			var title = _VirtualDom_doc.title;
			var bodyNode = _VirtualDom_doc.body;
			var currNode = _VirtualDom_virtualize(bodyNode);
			return _Browser_makeAnimator(initialModel, function(model)
			{
				_VirtualDom_divertHrefToApp = divertHrefToApp;
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.cS);
				var patches = _VirtualDom_diff(currNode, nextNode);
				bodyNode = _VirtualDom_applyPatches(bodyNode, currNode, patches, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp = 0;
				(title !== doc.b1) && (_VirtualDom_doc.title = title = doc.b1);
			});
		}
	);
});



// ANIMATION


var _Browser_cancelAnimationFrame =
	typeof cancelAnimationFrame !== 'undefined'
		? cancelAnimationFrame
		: function(id) { clearTimeout(id); };

var _Browser_requestAnimationFrame =
	typeof requestAnimationFrame !== 'undefined'
		? requestAnimationFrame
		: function(callback) { return setTimeout(callback, 1000 / 60); };


function _Browser_makeAnimator(model, draw)
{
	draw(model);

	var state = 0;

	function updateIfNeeded()
	{
		state = state === 1
			? 0
			: ( _Browser_requestAnimationFrame(updateIfNeeded), draw(model), 1 );
	}

	return function(nextModel, isSync)
	{
		model = nextModel;

		isSync
			? ( draw(model),
				state === 2 && (state = 1)
				)
			: ( state === 0 && _Browser_requestAnimationFrame(updateIfNeeded),
				state = 2
				);
	};
}



// APPLICATION


function _Browser_application(impl)
{
	var onUrlChange = impl.gb;
	var onUrlRequest = impl.gc;
	var key = function() { key.a(onUrlChange(_Browser_getUrl())); };

	return _Browser_document({
		dz: function(sendToApp)
		{
			key.a = sendToApp;
			_Browser_window.addEventListener('popstate', key);
			_Browser_window.navigator.userAgent.indexOf('Trident') < 0 || _Browser_window.addEventListener('hashchange', key);

			return F2(function(domNode, event)
			{
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
					var curr = _Browser_getUrl();
					var next = $elm$url$Url$fromString(href).a;
					sendToApp(onUrlRequest(
						(next
							&& curr.eH === next.eH
							&& curr.ee === next.ee
							&& curr.eE.a === next.eE.a
						)
							? $elm$browser$Browser$Internal(next)
							: $elm$browser$Browser$External(href)
					));
				}
			});
		},
		fT: function(flags)
		{
			return A3(impl.fT, flags, _Browser_getUrl(), key);
		},
		gE: impl.gE,
		gC: impl.gC,
		gt: impl.gt
	});
}

function _Browser_getUrl()
{
	return $elm$url$Url$fromString(_VirtualDom_doc.location.href).a || _Debug_crash(1);
}

var _Browser_go = F2(function(key, n)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		n && history.go(n);
		key();
	}));
});

var _Browser_pushUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.pushState({}, '', url);
		key();
	}));
});

var _Browser_replaceUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.replaceState({}, '', url);
		key();
	}));
});



// GLOBAL EVENTS


var _Browser_fakeNode = { addEventListener: function() {}, removeEventListener: function() {} };
var _Browser_doc = typeof document !== 'undefined' ? document : _Browser_fakeNode;
var _Browser_window = typeof window !== 'undefined' ? window : _Browser_fakeNode;

var _Browser_on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(event)); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});

var _Browser_decodeEvent = F2(function(decoder, event)
{
	var result = _Json_runHelp(decoder, event);
	return $elm$core$Result$isOk(result) ? $elm$core$Maybe$Just(result.a) : $elm$core$Maybe$Nothing;
});



// PAGE VISIBILITY


function _Browser_visibilityInfo()
{
	return (typeof _VirtualDom_doc.hidden !== 'undefined')
		? { a4: 'hidden', fm: 'visibilitychange' }
		:
	(typeof _VirtualDom_doc.mozHidden !== 'undefined')
		? { a4: 'mozHidden', fm: 'mozvisibilitychange' }
		:
	(typeof _VirtualDom_doc.msHidden !== 'undefined')
		? { a4: 'msHidden', fm: 'msvisibilitychange' }
		:
	(typeof _VirtualDom_doc.webkitHidden !== 'undefined')
		? { a4: 'webkitHidden', fm: 'webkitvisibilitychange' }
		: { a4: 'hidden', fm: 'visibilitychange' };
}



// ANIMATION FRAMES


function _Browser_rAF()
{
	return _Scheduler_binding(function(callback)
	{
		var id = _Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(Date.now()));
		});

		return function() {
			_Browser_cancelAnimationFrame(id);
		};
	});
}


function _Browser_now()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(Date.now()));
	});
}



// DOM STUFF


function _Browser_withNode(id, doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			var node = document.getElementById(id);
			callback(node
				? _Scheduler_succeed(doStuff(node))
				: _Scheduler_fail($elm$browser$Browser$Dom$NotFound(id))
			);
		});
	});
}


function _Browser_withWindow(doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(doStuff()));
		});
	});
}


// FOCUS and BLUR


var _Browser_call = F2(function(functionName, id)
{
	return _Browser_withNode(id, function(node) {
		node[functionName]();
		return _Utils_Tuple0;
	});
});



// WINDOW VIEWPORT


function _Browser_getViewport()
{
	return {
		eQ: _Browser_getScene(),
		e3: {
			e8: _Browser_window.pageXOffset,
			e9: _Browser_window.pageYOffset,
			e6: _Browser_doc.documentElement.clientWidth,
			ed: _Browser_doc.documentElement.clientHeight
		}
	};
}

function _Browser_getScene()
{
	var body = _Browser_doc.body;
	var elem = _Browser_doc.documentElement;
	return {
		e6: Math.max(body.scrollWidth, body.offsetWidth, elem.scrollWidth, elem.offsetWidth, elem.clientWidth),
		ed: Math.max(body.scrollHeight, body.offsetHeight, elem.scrollHeight, elem.offsetHeight, elem.clientHeight)
	};
}

var _Browser_setViewport = F2(function(x, y)
{
	return _Browser_withWindow(function()
	{
		_Browser_window.scroll(x, y);
		return _Utils_Tuple0;
	});
});



// ELEMENT VIEWPORT


function _Browser_getViewportOf(id)
{
	return _Browser_withNode(id, function(node)
	{
		return {
			eQ: {
				e6: node.scrollWidth,
				ed: node.scrollHeight
			},
			e3: {
				e8: node.scrollLeft,
				e9: node.scrollTop,
				e6: node.clientWidth,
				ed: node.clientHeight
			}
		};
	});
}


var _Browser_setViewportOf = F3(function(id, x, y)
{
	return _Browser_withNode(id, function(node)
	{
		node.scrollLeft = x;
		node.scrollTop = y;
		return _Utils_Tuple0;
	});
});



// ELEMENT


function _Browser_getElement(id)
{
	return _Browser_withNode(id, function(node)
	{
		var rect = node.getBoundingClientRect();
		var x = _Browser_window.pageXOffset;
		var y = _Browser_window.pageYOffset;
		return {
			eQ: _Browser_getScene(),
			e3: {
				e8: x,
				e9: y,
				e6: _Browser_doc.documentElement.clientWidth,
				ed: _Browser_doc.documentElement.clientHeight
			},
			fy: {
				e8: x + rect.left,
				e9: y + rect.top,
				e6: rect.width,
				ed: rect.height
			}
		};
	});
}



// LOAD and RELOAD


function _Browser_reload(skipCache)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		_VirtualDom_doc.location.reload(skipCache);
	}));
}

function _Browser_load(url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		try
		{
			_Browser_window.location = url;
		}
		catch(err)
		{
			// Only Firefox can throw a NS_ERROR_MALFORMED_URI exception here.
			// Other browsers reload the page, so let's be consistent about that.
			_VirtualDom_doc.location.reload(false);
		}
	}));
}



function _Time_now(millisToPosix)
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(millisToPosix(Date.now())));
	});
}

var _Time_setInterval = F2(function(interval, task)
{
	return _Scheduler_binding(function(callback)
	{
		var id = setInterval(function() { _Scheduler_rawSpawn(task); }, interval);
		return function() { clearInterval(id); };
	});
});

function _Time_here()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(
			A2($elm$time$Time$customZone, -(new Date().getTimezoneOffset()), _List_Nil)
		));
	});
}


function _Time_getZoneName()
{
	return _Scheduler_binding(function(callback)
	{
		try
		{
			var name = $elm$time$Time$Name(Intl.DateTimeFormat().resolvedOptions().timeZone);
		}
		catch (e)
		{
			var name = $elm$time$Time$Offset(new Date().getTimezoneOffset());
		}
		callback(_Scheduler_succeed(name));
	});
}



var _Bitwise_and = F2(function(a, b)
{
	return a & b;
});

var _Bitwise_or = F2(function(a, b)
{
	return a | b;
});

var _Bitwise_xor = F2(function(a, b)
{
	return a ^ b;
});

function _Bitwise_complement(a)
{
	return ~a;
};

var _Bitwise_shiftLeftBy = F2(function(offset, a)
{
	return a << offset;
});

var _Bitwise_shiftRightBy = F2(function(offset, a)
{
	return a >> offset;
});

var _Bitwise_shiftRightZfBy = F2(function(offset, a)
{
	return a >>> offset;
});
var $elm$core$Basics$EQ = 1;
var $elm$core$Basics$GT = 2;
var $elm$core$Basics$LT = 0;
var $elm$core$List$cons = _List_cons;
var $elm$core$Dict$foldr = F3(
	function (func, acc, t) {
		foldr:
		while (true) {
			if (t.$ === -2) {
				return acc;
			} else {
				var key = t.b;
				var value = t.c;
				var left = t.d;
				var right = t.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldr, func, acc, right)),
					$temp$t = left;
				func = $temp$func;
				acc = $temp$acc;
				t = $temp$t;
				continue foldr;
			}
		}
	});
var $elm$core$Dict$toList = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, list) {
				return A2(
					$elm$core$List$cons,
					_Utils_Tuple2(key, value),
					list);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Dict$keys = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, keyList) {
				return A2($elm$core$List$cons, key, keyList);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Set$toList = function (_v0) {
	var dict = _v0;
	return $elm$core$Dict$keys(dict);
};
var $elm$core$Elm$JsArray$foldr = _JsArray_foldr;
var $elm$core$Array$foldr = F3(
	function (func, baseCase, _v0) {
		var tree = _v0.c;
		var tail = _v0.d;
		var helper = F2(
			function (node, acc) {
				if (!node.$) {
					var subTree = node.a;
					return A3($elm$core$Elm$JsArray$foldr, helper, acc, subTree);
				} else {
					var values = node.a;
					return A3($elm$core$Elm$JsArray$foldr, func, acc, values);
				}
			});
		return A3(
			$elm$core$Elm$JsArray$foldr,
			helper,
			A3($elm$core$Elm$JsArray$foldr, func, baseCase, tail),
			tree);
	});
var $elm$core$Array$toList = function (array) {
	return A3($elm$core$Array$foldr, $elm$core$List$cons, _List_Nil, array);
};
var $elm$core$Result$Err = function (a) {
	return {$: 1, a: a};
};
var $elm$json$Json$Decode$Failure = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $elm$json$Json$Decode$Field = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$json$Json$Decode$Index = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $elm$core$Result$Ok = function (a) {
	return {$: 0, a: a};
};
var $elm$json$Json$Decode$OneOf = function (a) {
	return {$: 2, a: a};
};
var $elm$core$Basics$False = 1;
var $elm$core$Basics$add = _Basics_add;
var $elm$core$Maybe$Just = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Maybe$Nothing = {$: 1};
var $elm$core$String$all = _String_all;
var $elm$core$Basics$and = _Basics_and;
var $elm$core$Basics$append = _Utils_append;
var $elm$json$Json$Encode$encode = _Json_encode;
var $elm$core$String$fromInt = _String_fromNumber;
var $elm$core$String$join = F2(
	function (sep, chunks) {
		return A2(
			_String_join,
			sep,
			_List_toArray(chunks));
	});
var $elm$core$String$split = F2(
	function (sep, string) {
		return _List_fromArray(
			A2(_String_split, sep, string));
	});
var $elm$json$Json$Decode$indent = function (str) {
	return A2(
		$elm$core$String$join,
		'\n    ',
		A2($elm$core$String$split, '\n', str));
};
var $elm$core$List$foldl = F3(
	function (func, acc, list) {
		foldl:
		while (true) {
			if (!list.b) {
				return acc;
			} else {
				var x = list.a;
				var xs = list.b;
				var $temp$func = func,
					$temp$acc = A2(func, x, acc),
					$temp$list = xs;
				func = $temp$func;
				acc = $temp$acc;
				list = $temp$list;
				continue foldl;
			}
		}
	});
var $elm$core$List$length = function (xs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, i) {
				return i + 1;
			}),
		0,
		xs);
};
var $elm$core$List$map2 = _List_map2;
var $elm$core$Basics$le = _Utils_le;
var $elm$core$Basics$sub = _Basics_sub;
var $elm$core$List$rangeHelp = F3(
	function (lo, hi, list) {
		rangeHelp:
		while (true) {
			if (_Utils_cmp(lo, hi) < 1) {
				var $temp$lo = lo,
					$temp$hi = hi - 1,
					$temp$list = A2($elm$core$List$cons, hi, list);
				lo = $temp$lo;
				hi = $temp$hi;
				list = $temp$list;
				continue rangeHelp;
			} else {
				return list;
			}
		}
	});
var $elm$core$List$range = F2(
	function (lo, hi) {
		return A3($elm$core$List$rangeHelp, lo, hi, _List_Nil);
	});
var $elm$core$List$indexedMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$map2,
			f,
			A2(
				$elm$core$List$range,
				0,
				$elm$core$List$length(xs) - 1),
			xs);
	});
var $elm$core$Char$toCode = _Char_toCode;
var $elm$core$Char$isLower = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (97 <= code) && (code <= 122);
};
var $elm$core$Char$isUpper = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 90) && (65 <= code);
};
var $elm$core$Basics$or = _Basics_or;
var $elm$core$Char$isAlpha = function (_char) {
	return $elm$core$Char$isLower(_char) || $elm$core$Char$isUpper(_char);
};
var $elm$core$Char$isDigit = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 57) && (48 <= code);
};
var $elm$core$Char$isAlphaNum = function (_char) {
	return $elm$core$Char$isLower(_char) || ($elm$core$Char$isUpper(_char) || $elm$core$Char$isDigit(_char));
};
var $elm$core$List$reverse = function (list) {
	return A3($elm$core$List$foldl, $elm$core$List$cons, _List_Nil, list);
};
var $elm$core$String$uncons = _String_uncons;
var $elm$json$Json$Decode$errorOneOf = F2(
	function (i, error) {
		return '\n\n(' + ($elm$core$String$fromInt(i + 1) + (') ' + $elm$json$Json$Decode$indent(
			$elm$json$Json$Decode$errorToString(error))));
	});
var $elm$json$Json$Decode$errorToString = function (error) {
	return A2($elm$json$Json$Decode$errorToStringHelp, error, _List_Nil);
};
var $elm$json$Json$Decode$errorToStringHelp = F2(
	function (error, context) {
		errorToStringHelp:
		while (true) {
			switch (error.$) {
				case 0:
					var f = error.a;
					var err = error.b;
					var isSimple = function () {
						var _v1 = $elm$core$String$uncons(f);
						if (_v1.$ === 1) {
							return false;
						} else {
							var _v2 = _v1.a;
							var _char = _v2.a;
							var rest = _v2.b;
							return $elm$core$Char$isAlpha(_char) && A2($elm$core$String$all, $elm$core$Char$isAlphaNum, rest);
						}
					}();
					var fieldName = isSimple ? ('.' + f) : ('[\'' + (f + '\']'));
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, fieldName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 1:
					var i = error.a;
					var err = error.b;
					var indexName = '[' + ($elm$core$String$fromInt(i) + ']');
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, indexName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 2:
					var errors = error.a;
					if (!errors.b) {
						return 'Ran into a Json.Decode.oneOf with no possibilities' + function () {
							if (!context.b) {
								return '!';
							} else {
								return ' at json' + A2(
									$elm$core$String$join,
									'',
									$elm$core$List$reverse(context));
							}
						}();
					} else {
						if (!errors.b.b) {
							var err = errors.a;
							var $temp$error = err,
								$temp$context = context;
							error = $temp$error;
							context = $temp$context;
							continue errorToStringHelp;
						} else {
							var starter = function () {
								if (!context.b) {
									return 'Json.Decode.oneOf';
								} else {
									return 'The Json.Decode.oneOf at json' + A2(
										$elm$core$String$join,
										'',
										$elm$core$List$reverse(context));
								}
							}();
							var introduction = starter + (' failed in the following ' + ($elm$core$String$fromInt(
								$elm$core$List$length(errors)) + ' ways:'));
							return A2(
								$elm$core$String$join,
								'\n\n',
								A2(
									$elm$core$List$cons,
									introduction,
									A2($elm$core$List$indexedMap, $elm$json$Json$Decode$errorOneOf, errors)));
						}
					}
				default:
					var msg = error.a;
					var json = error.b;
					var introduction = function () {
						if (!context.b) {
							return 'Problem with the given value:\n\n';
						} else {
							return 'Problem with the value at json' + (A2(
								$elm$core$String$join,
								'',
								$elm$core$List$reverse(context)) + ':\n\n    ');
						}
					}();
					return introduction + ($elm$json$Json$Decode$indent(
						A2($elm$json$Json$Encode$encode, 4, json)) + ('\n\n' + msg));
			}
		}
	});
var $elm$core$Array$branchFactor = 32;
var $elm$core$Array$Array_elm_builtin = F4(
	function (a, b, c, d) {
		return {$: 0, a: a, b: b, c: c, d: d};
	});
var $elm$core$Elm$JsArray$empty = _JsArray_empty;
var $elm$core$Basics$ceiling = _Basics_ceiling;
var $elm$core$Basics$fdiv = _Basics_fdiv;
var $elm$core$Basics$logBase = F2(
	function (base, number) {
		return _Basics_log(number) / _Basics_log(base);
	});
var $elm$core$Basics$toFloat = _Basics_toFloat;
var $elm$core$Array$shiftStep = $elm$core$Basics$ceiling(
	A2($elm$core$Basics$logBase, 2, $elm$core$Array$branchFactor));
var $elm$core$Array$empty = A4($elm$core$Array$Array_elm_builtin, 0, $elm$core$Array$shiftStep, $elm$core$Elm$JsArray$empty, $elm$core$Elm$JsArray$empty);
var $elm$core$Elm$JsArray$initialize = _JsArray_initialize;
var $elm$core$Array$Leaf = function (a) {
	return {$: 1, a: a};
};
var $elm$core$Basics$apL = F2(
	function (f, x) {
		return f(x);
	});
var $elm$core$Basics$apR = F2(
	function (x, f) {
		return f(x);
	});
var $elm$core$Basics$eq = _Utils_equal;
var $elm$core$Basics$floor = _Basics_floor;
var $elm$core$Elm$JsArray$length = _JsArray_length;
var $elm$core$Basics$gt = _Utils_gt;
var $elm$core$Basics$max = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) > 0) ? x : y;
	});
var $elm$core$Basics$mul = _Basics_mul;
var $elm$core$Array$SubTree = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Elm$JsArray$initializeFromList = _JsArray_initializeFromList;
var $elm$core$Array$compressNodes = F2(
	function (nodes, acc) {
		compressNodes:
		while (true) {
			var _v0 = A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodes);
			var node = _v0.a;
			var remainingNodes = _v0.b;
			var newAcc = A2(
				$elm$core$List$cons,
				$elm$core$Array$SubTree(node),
				acc);
			if (!remainingNodes.b) {
				return $elm$core$List$reverse(newAcc);
			} else {
				var $temp$nodes = remainingNodes,
					$temp$acc = newAcc;
				nodes = $temp$nodes;
				acc = $temp$acc;
				continue compressNodes;
			}
		}
	});
var $elm$core$Tuple$first = function (_v0) {
	var x = _v0.a;
	return x;
};
var $elm$core$Array$treeFromBuilder = F2(
	function (nodeList, nodeListSize) {
		treeFromBuilder:
		while (true) {
			var newNodeSize = $elm$core$Basics$ceiling(nodeListSize / $elm$core$Array$branchFactor);
			if (newNodeSize === 1) {
				return A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodeList).a;
			} else {
				var $temp$nodeList = A2($elm$core$Array$compressNodes, nodeList, _List_Nil),
					$temp$nodeListSize = newNodeSize;
				nodeList = $temp$nodeList;
				nodeListSize = $temp$nodeListSize;
				continue treeFromBuilder;
			}
		}
	});
var $elm$core$Array$builderToArray = F2(
	function (reverseNodeList, builder) {
		if (!builder.p) {
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.gx),
				$elm$core$Array$shiftStep,
				$elm$core$Elm$JsArray$empty,
				builder.gx);
		} else {
			var treeLen = builder.p * $elm$core$Array$branchFactor;
			var depth = $elm$core$Basics$floor(
				A2($elm$core$Basics$logBase, $elm$core$Array$branchFactor, treeLen - 1));
			var correctNodeList = reverseNodeList ? $elm$core$List$reverse(builder.v) : builder.v;
			var tree = A2($elm$core$Array$treeFromBuilder, correctNodeList, builder.p);
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.gx) + treeLen,
				A2($elm$core$Basics$max, 5, depth * $elm$core$Array$shiftStep),
				tree,
				builder.gx);
		}
	});
var $elm$core$Basics$idiv = _Basics_idiv;
var $elm$core$Basics$lt = _Utils_lt;
var $elm$core$Array$initializeHelp = F5(
	function (fn, fromIndex, len, nodeList, tail) {
		initializeHelp:
		while (true) {
			if (fromIndex < 0) {
				return A2(
					$elm$core$Array$builderToArray,
					false,
					{v: nodeList, p: (len / $elm$core$Array$branchFactor) | 0, gx: tail});
			} else {
				var leaf = $elm$core$Array$Leaf(
					A3($elm$core$Elm$JsArray$initialize, $elm$core$Array$branchFactor, fromIndex, fn));
				var $temp$fn = fn,
					$temp$fromIndex = fromIndex - $elm$core$Array$branchFactor,
					$temp$len = len,
					$temp$nodeList = A2($elm$core$List$cons, leaf, nodeList),
					$temp$tail = tail;
				fn = $temp$fn;
				fromIndex = $temp$fromIndex;
				len = $temp$len;
				nodeList = $temp$nodeList;
				tail = $temp$tail;
				continue initializeHelp;
			}
		}
	});
var $elm$core$Basics$remainderBy = _Basics_remainderBy;
var $elm$core$Array$initialize = F2(
	function (len, fn) {
		if (len <= 0) {
			return $elm$core$Array$empty;
		} else {
			var tailLen = len % $elm$core$Array$branchFactor;
			var tail = A3($elm$core$Elm$JsArray$initialize, tailLen, len - tailLen, fn);
			var initialFromIndex = (len - tailLen) - $elm$core$Array$branchFactor;
			return A5($elm$core$Array$initializeHelp, fn, initialFromIndex, len, _List_Nil, tail);
		}
	});
var $elm$core$Basics$True = 0;
var $elm$core$Result$isOk = function (result) {
	if (!result.$) {
		return true;
	} else {
		return false;
	}
};
var $elm$json$Json$Decode$map = _Json_map1;
var $elm$json$Json$Decode$map2 = _Json_map2;
var $elm$json$Json$Decode$succeed = _Json_succeed;
var $elm$virtual_dom$VirtualDom$toHandlerInt = function (handler) {
	switch (handler.$) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		default:
			return 3;
	}
};
var $elm$browser$Browser$External = function (a) {
	return {$: 1, a: a};
};
var $elm$browser$Browser$Internal = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Basics$identity = function (x) {
	return x;
};
var $elm$browser$Browser$Dom$NotFound = $elm$core$Basics$identity;
var $elm$url$Url$Http = 0;
var $elm$url$Url$Https = 1;
var $elm$url$Url$Url = F6(
	function (protocol, host, port_, path, query, fragment) {
		return {d6: fragment, ee: host, eA: path, eE: port_, eH: protocol, eI: query};
	});
var $elm$core$String$contains = _String_contains;
var $elm$core$String$length = _String_length;
var $elm$core$String$slice = _String_slice;
var $elm$core$String$dropLeft = F2(
	function (n, string) {
		return (n < 1) ? string : A3(
			$elm$core$String$slice,
			n,
			$elm$core$String$length(string),
			string);
	});
var $elm$core$String$indexes = _String_indexes;
var $elm$core$String$isEmpty = function (string) {
	return string === '';
};
var $elm$core$String$left = F2(
	function (n, string) {
		return (n < 1) ? '' : A3($elm$core$String$slice, 0, n, string);
	});
var $elm$core$String$toInt = _String_toInt;
var $elm$url$Url$chompBeforePath = F5(
	function (protocol, path, params, frag, str) {
		if ($elm$core$String$isEmpty(str) || A2($elm$core$String$contains, '@', str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, ':', str);
			if (!_v0.b) {
				return $elm$core$Maybe$Just(
					A6($elm$url$Url$Url, protocol, str, $elm$core$Maybe$Nothing, path, params, frag));
			} else {
				if (!_v0.b.b) {
					var i = _v0.a;
					var _v1 = $elm$core$String$toInt(
						A2($elm$core$String$dropLeft, i + 1, str));
					if (_v1.$ === 1) {
						return $elm$core$Maybe$Nothing;
					} else {
						var port_ = _v1;
						return $elm$core$Maybe$Just(
							A6(
								$elm$url$Url$Url,
								protocol,
								A2($elm$core$String$left, i, str),
								port_,
								path,
								params,
								frag));
					}
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}
		}
	});
var $elm$url$Url$chompBeforeQuery = F4(
	function (protocol, params, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '/', str);
			if (!_v0.b) {
				return A5($elm$url$Url$chompBeforePath, protocol, '/', params, frag, str);
			} else {
				var i = _v0.a;
				return A5(
					$elm$url$Url$chompBeforePath,
					protocol,
					A2($elm$core$String$dropLeft, i, str),
					params,
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompBeforeFragment = F3(
	function (protocol, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '?', str);
			if (!_v0.b) {
				return A4($elm$url$Url$chompBeforeQuery, protocol, $elm$core$Maybe$Nothing, frag, str);
			} else {
				var i = _v0.a;
				return A4(
					$elm$url$Url$chompBeforeQuery,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompAfterProtocol = F2(
	function (protocol, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '#', str);
			if (!_v0.b) {
				return A3($elm$url$Url$chompBeforeFragment, protocol, $elm$core$Maybe$Nothing, str);
			} else {
				var i = _v0.a;
				return A3(
					$elm$url$Url$chompBeforeFragment,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$core$String$startsWith = _String_startsWith;
var $elm$url$Url$fromString = function (str) {
	return A2($elm$core$String$startsWith, 'http://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		0,
		A2($elm$core$String$dropLeft, 7, str)) : (A2($elm$core$String$startsWith, 'https://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		1,
		A2($elm$core$String$dropLeft, 8, str)) : $elm$core$Maybe$Nothing);
};
var $elm$core$Basics$never = function (_v0) {
	never:
	while (true) {
		var nvr = _v0;
		var $temp$_v0 = nvr;
		_v0 = $temp$_v0;
		continue never;
	}
};
var $elm$core$Task$Perform = $elm$core$Basics$identity;
var $elm$core$Task$succeed = _Scheduler_succeed;
var $elm$core$Task$init = $elm$core$Task$succeed(0);
var $elm$core$List$foldrHelper = F4(
	function (fn, acc, ctr, ls) {
		if (!ls.b) {
			return acc;
		} else {
			var a = ls.a;
			var r1 = ls.b;
			if (!r1.b) {
				return A2(fn, a, acc);
			} else {
				var b = r1.a;
				var r2 = r1.b;
				if (!r2.b) {
					return A2(
						fn,
						a,
						A2(fn, b, acc));
				} else {
					var c = r2.a;
					var r3 = r2.b;
					if (!r3.b) {
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(fn, c, acc)));
					} else {
						var d = r3.a;
						var r4 = r3.b;
						var res = (ctr > 500) ? A3(
							$elm$core$List$foldl,
							fn,
							acc,
							$elm$core$List$reverse(r4)) : A4($elm$core$List$foldrHelper, fn, acc, ctr + 1, r4);
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(
									fn,
									c,
									A2(fn, d, res))));
					}
				}
			}
		}
	});
var $elm$core$List$foldr = F3(
	function (fn, acc, ls) {
		return A4($elm$core$List$foldrHelper, fn, acc, 0, ls);
	});
var $elm$core$List$map = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, acc) {
					return A2(
						$elm$core$List$cons,
						f(x),
						acc);
				}),
			_List_Nil,
			xs);
	});
var $elm$core$Task$andThen = _Scheduler_andThen;
var $elm$core$Task$map = F2(
	function (func, taskA) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return $elm$core$Task$succeed(
					func(a));
			},
			taskA);
	});
var $elm$core$Task$map2 = F3(
	function (func, taskA, taskB) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return A2(
					$elm$core$Task$andThen,
					function (b) {
						return $elm$core$Task$succeed(
							A2(func, a, b));
					},
					taskB);
			},
			taskA);
	});
var $elm$core$Task$sequence = function (tasks) {
	return A3(
		$elm$core$List$foldr,
		$elm$core$Task$map2($elm$core$List$cons),
		$elm$core$Task$succeed(_List_Nil),
		tasks);
};
var $elm$core$Platform$sendToApp = _Platform_sendToApp;
var $elm$core$Task$spawnCmd = F2(
	function (router, _v0) {
		var task = _v0;
		return _Scheduler_spawn(
			A2(
				$elm$core$Task$andThen,
				$elm$core$Platform$sendToApp(router),
				task));
	});
var $elm$core$Task$onEffects = F3(
	function (router, commands, state) {
		return A2(
			$elm$core$Task$map,
			function (_v0) {
				return 0;
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Task$spawnCmd(router),
					commands)));
	});
var $elm$core$Task$onSelfMsg = F3(
	function (_v0, _v1, _v2) {
		return $elm$core$Task$succeed(0);
	});
var $elm$core$Task$cmdMap = F2(
	function (tagger, _v0) {
		var task = _v0;
		return A2($elm$core$Task$map, tagger, task);
	});
_Platform_effectManagers['Task'] = _Platform_createManager($elm$core$Task$init, $elm$core$Task$onEffects, $elm$core$Task$onSelfMsg, $elm$core$Task$cmdMap);
var $elm$core$Task$command = _Platform_leaf('Task');
var $elm$core$Task$perform = F2(
	function (toMessage, task) {
		return $elm$core$Task$command(
			A2($elm$core$Task$map, toMessage, task));
	});
var $elm$browser$Browser$element = _Browser_element;
var $author$project$Main$NoPanel = {$: 0};
var $author$project$Main$NotAsked = {$: 0};
var $author$project$Transport$Unsupported = 4;
var $elm$json$Json$Decode$bool = _Json_decodeBool;
var $elm$json$Json$Decode$decodeValue = _Json_run;
var $elm$json$Json$Decode$field = _Json_decodeField;
var $author$project$Transport$arrivalLink = function (flags) {
	var _v0 = A2(
		$elm$json$Json$Decode$decodeValue,
		A2($elm$json$Json$Decode$field, 'webSerial', $elm$json$Json$Decode$bool),
		flags);
	if (!_v0.$) {
		if (!_v0.a) {
			return $elm$core$Maybe$Just(4);
		} else {
			return $elm$core$Maybe$Nothing;
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Model$Greeting = {$: 0};
var $author$project$Model$Seat = $elm$core$Basics$identity;
var $author$project$Pace$Steady = 0;
var $elm$core$Dict$RBEmpty_elm_builtin = {$: -2};
var $elm$core$Dict$empty = $elm$core$Dict$RBEmpty_elm_builtin;
var $author$project$Schema$Schema = $elm$core$Basics$identity;
var $author$project$Schema$empty = {
	cW: $elm$core$Maybe$Nothing,
	fS: $elm$core$Dict$empty,
	cq: {ch: _List_Nil, c_: $elm$core$Maybe$Nothing, du: $elm$core$Maybe$Nothing, cH: _List_Nil},
	di: {cU: _List_Nil, co: _List_Nil, fW: _List_Nil, bD: $elm$core$Maybe$Nothing, dm: _List_Nil, dw: $elm$core$Maybe$Nothing, dC: $elm$core$Maybe$Nothing},
	a9: _List_Nil,
	aj: _List_Nil
};
var $elm$core$Set$Set_elm_builtin = $elm$core$Basics$identity;
var $elm$core$Set$empty = $elm$core$Dict$empty;
var $author$project$Flow$Flow = $elm$core$Basics$identity;
var $author$project$Flow$idle = {bs: 0, i: $elm$core$Dict$empty, k: $elm$core$Dict$empty, cD: 0, bh: $elm$core$Maybe$Nothing, w: $elm$core$Maybe$Nothing};
var $elm$time$Time$Posix = $elm$core$Basics$identity;
var $elm$time$Time$millisToPosix = $elm$core$Basics$identity;
var $author$project$Model$init = {
	f: $elm$core$Maybe$Nothing,
	e: _List_Nil,
	M: $elm$core$Set$empty,
	bv: $elm$core$Dict$empty,
	aJ: $elm$core$Maybe$Nothing,
	o: $elm$core$Maybe$Nothing,
	fG: $elm$core$Maybe$Nothing,
	c: $author$project$Flow$idle,
	aL: $elm$core$Maybe$Nothing,
	ag: $elm$core$Dict$empty,
	cn: $elm$time$Time$millisToPosix(0),
	a3: $elm$core$Dict$empty,
	aO: $author$project$Schema$empty,
	aP: _List_Nil,
	P: _List_Nil,
	ah: $elm$core$Maybe$Nothing,
	av: false,
	f_: $elm$core$Maybe$Nothing,
	a5: $elm$core$Maybe$Nothing,
	aw: 0,
	bC: _List_Nil,
	dd: $elm$core$Maybe$Nothing,
	bD: $elm$core$Dict$empty,
	cq: $author$project$Schema$empty,
	di: $author$project$Schema$empty,
	az: $author$project$Schema$empty,
	t: $elm$time$Time$millisToPosix(0),
	bK: $author$project$Schema$empty,
	q: 0,
	bL: 0,
	ez: $elm$core$Maybe$Nothing,
	aA: $elm$core$Dict$empty,
	bP: $elm$core$Dict$empty,
	cw: $elm$core$Maybe$Nothing,
	B: 0,
	bb: $elm$core$Maybe$Nothing,
	l: $elm$core$Dict$empty,
	bd: _List_Nil,
	be: false,
	ac: $elm$core$Dict$empty,
	cB: $elm$core$Maybe$Nothing,
	m: $author$project$Schema$empty,
	ad: 0,
	bU: $author$project$Schema$empty,
	cF: $elm$core$Dict$empty,
	cG: $elm$core$Maybe$Nothing,
	bV: $elm$core$Dict$empty,
	bW: $elm$core$Dict$empty,
	dB: $elm$core$Maybe$Nothing,
	b: $author$project$Model$Greeting,
	bY: $elm$core$Dict$empty,
	cJ: $elm$core$Maybe$Nothing,
	G: $elm$core$Dict$empty,
	V: $elm$core$Dict$empty,
	gD: $elm$core$Maybe$Nothing,
	bm: false
};
var $author$project$Main$arrive = function (flags) {
	var start = $author$project$Model$init;
	return _Utils_update(
		start,
		{
			f_: $author$project$Transport$arrivalLink(flags)
		});
};
var $author$project$Ui$Tokens$Day = 0;
var $author$project$Ui$Tokens$Night = 1;
var $elm$core$Maybe$andThen = F2(
	function (callback, maybeValue) {
		if (!maybeValue.$) {
			var value = maybeValue.a;
			return callback(value);
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Ui$Tokens$fromName = function (s) {
	switch (s) {
		case 'day':
			return $elm$core$Maybe$Just(0);
		case 'night':
			return $elm$core$Maybe$Just(1);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Ui$Tokens$fromPreference = function (p) {
	var _v0 = A2($elm$core$Maybe$andThen, $author$project$Ui$Tokens$fromName, p.aU);
	if (!_v0.$) {
		var t = _v0.a;
		return t;
	} else {
		var _v1 = p.ct;
		if (!_v1) {
			return 1;
		} else {
			return 0;
		}
	}
};
var $author$project$View$EnginePage$EngineScreen = 0;
var $author$project$Ui$PadStrip$Kit = {$: 0};
var $author$project$View$EnginePage$UnitDefault = function (a) {
	return {$: 0, a: a};
};
var $author$project$Ui$Control$Wanted = $elm$core$Basics$identity;
var $author$project$Ui$Control$empty = {cs: 0, aX: $elm$core$Dict$empty};
var $author$project$Ui$Control$Idle = {$: 0};
var $author$project$Ui$Control$idle = $author$project$Ui$Control$Idle;
var $author$project$Ui$Page$State = $elm$core$Basics$identity;
var $author$project$Ui$Module$Folds = $elm$core$Basics$identity;
var $author$project$Ui$Module$noFolds = $elm$core$Set$empty;
var $author$project$Ui$Chip$Chips = $elm$core$Basics$identity;
var $author$project$Ui$Chip$none = $elm$core$Set$empty;
var $author$project$Ui$Page$init = function (t) {
	return {cl: $author$project$Ui$Module$noFolds, a4: $author$project$Ui$Chip$none, bj: t};
};
var $author$project$Ui$Menu$Shut = {$: 0};
var $author$project$Ui$Menu$shut = $author$project$Ui$Menu$Shut;
var $author$project$View$EnginePage$init = function (t) {
	return {
		a_: $elm$core$Dict$empty,
		H: $author$project$View$EnginePage$UnitDefault(_List_Nil),
		a0: $author$project$Ui$Control$idle,
		bA: $elm$core$Maybe$Nothing,
		bF: $author$project$Ui$Menu$shut,
		bM: $author$project$Ui$Page$init(t),
		ak: $elm$core$Dict$empty,
		ad: $elm$core$Maybe$Nothing,
		aT: 0,
		b_: $author$project$Ui$PadStrip$Kit,
		af: $author$project$Ui$Control$empty
	};
};
var $elm$core$Platform$Cmd$batch = _Platform_batch;
var $elm$core$Platform$Cmd$none = $elm$core$Platform$Cmd$batch(_List_Nil);
var $author$project$Ui$Tokens$OsLight = 1;
var $elm$json$Json$Decode$null = _Json_decodeNull;
var $elm$json$Json$Decode$oneOf = _Json_oneOf;
var $elm$json$Json$Decode$nullable = function (decoder) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				$elm$json$Json$Decode$null($elm$core$Maybe$Nothing),
				A2($elm$json$Json$Decode$map, $elm$core$Maybe$Just, decoder)
			]));
};
var $author$project$Ui$Tokens$OsDark = 0;
var $author$project$Ui$Tokens$osOf = function (dark) {
	return dark ? 0 : 1;
};
var $elm$json$Json$Decode$string = _Json_decodeString;
var $author$project$Ui$Tokens$preferenceDecoder = A3(
	$elm$json$Json$Decode$map2,
	F2(
		function (s, dark) {
			return {
				ct: $author$project$Ui$Tokens$osOf(dark),
				aU: s
			};
		}),
	A2(
		$elm$json$Json$Decode$field,
		'stored',
		$elm$json$Json$Decode$nullable($elm$json$Json$Decode$string)),
	A2($elm$json$Json$Decode$field, 'dark', $elm$json$Json$Decode$bool));
var $elm$core$Result$withDefault = F2(
	function (def, result) {
		if (!result.$) {
			var a = result.a;
			return a;
		} else {
			return def;
		}
	});
var $author$project$Ui$Tokens$preference = function (flags) {
	return A2(
		$elm$core$Result$withDefault,
		{ct: 1, aU: $elm$core$Maybe$Nothing},
		A2($elm$json$Json$Decode$decodeValue, $author$project$Ui$Tokens$preferenceDecoder, flags));
};
var $author$project$Main$init = function (flags) {
	return _Utils_Tuple2(
		{
			R: $author$project$Main$NotAsked,
			bM: $author$project$View$EnginePage$init(
				$author$project$Ui$Tokens$fromPreference(
					$author$project$Ui$Tokens$preference(flags))),
			ab: $author$project$Main$NoPanel,
			U: $author$project$Main$arrive(flags)
		},
		$elm$core$Platform$Cmd$none);
};
var $author$project$Main$Ignore = {$: 7};
var $author$project$Main$LatestIs = function (a) {
	return {$: 4, a: a};
};
var $author$project$Main$Page = function (a) {
	return {$: 1, a: a};
};
var $author$project$Main$Taping = function (a) {
	return {$: 3, a: a};
};
var $author$project$Main$Unit = function (a) {
	return {$: 0, a: a};
};
var $author$project$Main$Updating = function (a) {
	return {$: 2, a: a};
};
var $elm$core$Platform$Sub$batch = _Platform_batch;
var $elm$core$Result$toMaybe = function (result) {
	if (!result.$) {
		var v = result.a;
		return $elm$core$Maybe$Just(v);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$json$Json$Decode$value = _Json_decodeValue;
var $author$project$Update$updateIn = _Platform_incomingPort('updateIn', $elm$json$Json$Decode$value);
var $author$project$Update$latestSub = F2(
	function (toMsg, ignored) {
		return $author$project$Update$updateIn(
			function (value) {
				var _v0 = A2(
					$elm$json$Json$Decode$decodeValue,
					A2($elm$json$Json$Decode$field, 'op', $elm$json$Json$Decode$string),
					value);
				if ((!_v0.$) && (_v0.a === 'latest')) {
					return toMsg(
						$elm$core$Result$toMaybe(
							A2(
								$elm$json$Json$Decode$decodeValue,
								A2($elm$json$Json$Decode$field, 'version', $elm$json$Json$Decode$string),
								value)));
				} else {
					return ignored;
				}
			});
	});
var $elm$core$Platform$Sub$map = _Platform_map;
var $author$project$Model$Line = function (a) {
	return {$: 1, a: a};
};
var $author$project$Model$LinkChanged = function (a) {
	return {$: 0, a: a};
};
var $author$project$Model$RecallGarbled = {$: 8};
var $author$project$Model$Recalled = function (a) {
	return {$: 7, a: a};
};
var $author$project$Model$Tick = function (a) {
	return {$: 2, a: a};
};
var $author$project$Model$WriteFailed = function (a) {
	return {$: 9, a: a};
};
var $elm$core$Basics$composeR = F3(
	function (f, g, x) {
		return g(
			f(x));
	});
var $author$project$Cache$Recalled = F2(
	function (key, lines) {
		return {eg: key, eo: lines};
	});
var $elm$json$Json$Decode$list = _Json_decodeList;
var $author$project$Cache$answer = A3(
	$elm$json$Json$Decode$map2,
	$author$project$Cache$Recalled,
	A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$field,
				'lines',
				$elm$json$Json$Decode$nullable(
					$elm$json$Json$Decode$list($elm$json$Json$Decode$string))),
				$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
			])));
var $author$project$Cache$decode = function (v) {
	return $elm$core$Result$toMaybe(
		A2($elm$json$Json$Decode$decodeValue, $author$project$Cache$answer, v));
};
var $elm$time$Time$Every = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$time$Time$State = F2(
	function (taggers, processes) {
		return {eG: processes, e_: taggers};
	});
var $elm$time$Time$init = $elm$core$Task$succeed(
	A2($elm$time$Time$State, $elm$core$Dict$empty, $elm$core$Dict$empty));
var $elm$core$Basics$compare = _Utils_compare;
var $elm$core$Dict$get = F2(
	function (targetKey, dict) {
		get:
		while (true) {
			if (dict.$ === -2) {
				return $elm$core$Maybe$Nothing;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var _v1 = A2($elm$core$Basics$compare, targetKey, key);
				switch (_v1) {
					case 0:
						var $temp$targetKey = targetKey,
							$temp$dict = left;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
					case 1:
						return $elm$core$Maybe$Just(value);
					default:
						var $temp$targetKey = targetKey,
							$temp$dict = right;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
				}
			}
		}
	});
var $elm$core$Dict$Black = 1;
var $elm$core$Dict$RBNode_elm_builtin = F5(
	function (a, b, c, d, e) {
		return {$: -1, a: a, b: b, c: c, d: d, e: e};
	});
var $elm$core$Dict$Red = 0;
var $elm$core$Dict$balance = F5(
	function (color, key, value, left, right) {
		if ((right.$ === -1) && (!right.a)) {
			var _v1 = right.a;
			var rK = right.b;
			var rV = right.c;
			var rLeft = right.d;
			var rRight = right.e;
			if ((left.$ === -1) && (!left.a)) {
				var _v3 = left.a;
				var lK = left.b;
				var lV = left.c;
				var lLeft = left.d;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					key,
					value,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					rK,
					rV,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, left, rLeft),
					rRight);
			}
		} else {
			if ((((left.$ === -1) && (!left.a)) && (left.d.$ === -1)) && (!left.d.a)) {
				var _v5 = left.a;
				var lK = left.b;
				var lV = left.c;
				var _v6 = left.d;
				var _v7 = _v6.a;
				var llK = _v6.b;
				var llV = _v6.c;
				var llLeft = _v6.d;
				var llRight = _v6.e;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					lK,
					lV,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, llK, llV, llLeft, llRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, key, value, lRight, right));
			} else {
				return A5($elm$core$Dict$RBNode_elm_builtin, color, key, value, left, right);
			}
		}
	});
var $elm$core$Dict$insertHelp = F3(
	function (key, value, dict) {
		if (dict.$ === -2) {
			return A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, $elm$core$Dict$RBEmpty_elm_builtin, $elm$core$Dict$RBEmpty_elm_builtin);
		} else {
			var nColor = dict.a;
			var nKey = dict.b;
			var nValue = dict.c;
			var nLeft = dict.d;
			var nRight = dict.e;
			var _v1 = A2($elm$core$Basics$compare, key, nKey);
			switch (_v1) {
				case 0:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						A3($elm$core$Dict$insertHelp, key, value, nLeft),
						nRight);
				case 1:
					return A5($elm$core$Dict$RBNode_elm_builtin, nColor, nKey, value, nLeft, nRight);
				default:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						nLeft,
						A3($elm$core$Dict$insertHelp, key, value, nRight));
			}
		}
	});
var $elm$core$Dict$insert = F3(
	function (key, value, dict) {
		var _v0 = A3($elm$core$Dict$insertHelp, key, value, dict);
		if ((_v0.$ === -1) && (!_v0.a)) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, 1, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$time$Time$addMySub = F2(
	function (_v0, state) {
		var interval = _v0.a;
		var tagger = _v0.b;
		var _v1 = A2($elm$core$Dict$get, interval, state);
		if (_v1.$ === 1) {
			return A3(
				$elm$core$Dict$insert,
				interval,
				_List_fromArray(
					[tagger]),
				state);
		} else {
			var taggers = _v1.a;
			return A3(
				$elm$core$Dict$insert,
				interval,
				A2($elm$core$List$cons, tagger, taggers),
				state);
		}
	});
var $elm$core$Process$kill = _Scheduler_kill;
var $elm$core$Dict$foldl = F3(
	function (func, acc, dict) {
		foldl:
		while (true) {
			if (dict.$ === -2) {
				return acc;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldl, func, acc, left)),
					$temp$dict = right;
				func = $temp$func;
				acc = $temp$acc;
				dict = $temp$dict;
				continue foldl;
			}
		}
	});
var $elm$core$Dict$merge = F6(
	function (leftStep, bothStep, rightStep, leftDict, rightDict, initialResult) {
		var stepState = F3(
			function (rKey, rValue, _v0) {
				stepState:
				while (true) {
					var list = _v0.a;
					var result = _v0.b;
					if (!list.b) {
						return _Utils_Tuple2(
							list,
							A3(rightStep, rKey, rValue, result));
					} else {
						var _v2 = list.a;
						var lKey = _v2.a;
						var lValue = _v2.b;
						var rest = list.b;
						if (_Utils_cmp(lKey, rKey) < 0) {
							var $temp$rKey = rKey,
								$temp$rValue = rValue,
								$temp$_v0 = _Utils_Tuple2(
								rest,
								A3(leftStep, lKey, lValue, result));
							rKey = $temp$rKey;
							rValue = $temp$rValue;
							_v0 = $temp$_v0;
							continue stepState;
						} else {
							if (_Utils_cmp(lKey, rKey) > 0) {
								return _Utils_Tuple2(
									list,
									A3(rightStep, rKey, rValue, result));
							} else {
								return _Utils_Tuple2(
									rest,
									A4(bothStep, lKey, lValue, rValue, result));
							}
						}
					}
				}
			});
		var _v3 = A3(
			$elm$core$Dict$foldl,
			stepState,
			_Utils_Tuple2(
				$elm$core$Dict$toList(leftDict),
				initialResult),
			rightDict);
		var leftovers = _v3.a;
		var intermediateResult = _v3.b;
		return A3(
			$elm$core$List$foldl,
			F2(
				function (_v4, result) {
					var k = _v4.a;
					var v = _v4.b;
					return A3(leftStep, k, v, result);
				}),
			intermediateResult,
			leftovers);
	});
var $elm$core$Platform$sendToSelf = _Platform_sendToSelf;
var $elm$time$Time$Name = function (a) {
	return {$: 0, a: a};
};
var $elm$time$Time$Offset = function (a) {
	return {$: 1, a: a};
};
var $elm$time$Time$Zone = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$time$Time$customZone = $elm$time$Time$Zone;
var $elm$time$Time$setInterval = _Time_setInterval;
var $elm$core$Process$spawn = _Scheduler_spawn;
var $elm$time$Time$spawnHelp = F3(
	function (router, intervals, processes) {
		if (!intervals.b) {
			return $elm$core$Task$succeed(processes);
		} else {
			var interval = intervals.a;
			var rest = intervals.b;
			var spawnTimer = $elm$core$Process$spawn(
				A2(
					$elm$time$Time$setInterval,
					interval,
					A2($elm$core$Platform$sendToSelf, router, interval)));
			var spawnRest = function (id) {
				return A3(
					$elm$time$Time$spawnHelp,
					router,
					rest,
					A3($elm$core$Dict$insert, interval, id, processes));
			};
			return A2($elm$core$Task$andThen, spawnRest, spawnTimer);
		}
	});
var $elm$time$Time$onEffects = F3(
	function (router, subs, _v0) {
		var processes = _v0.eG;
		var rightStep = F3(
			function (_v6, id, _v7) {
				var spawns = _v7.a;
				var existing = _v7.b;
				var kills = _v7.c;
				return _Utils_Tuple3(
					spawns,
					existing,
					A2(
						$elm$core$Task$andThen,
						function (_v5) {
							return kills;
						},
						$elm$core$Process$kill(id)));
			});
		var newTaggers = A3($elm$core$List$foldl, $elm$time$Time$addMySub, $elm$core$Dict$empty, subs);
		var leftStep = F3(
			function (interval, taggers, _v4) {
				var spawns = _v4.a;
				var existing = _v4.b;
				var kills = _v4.c;
				return _Utils_Tuple3(
					A2($elm$core$List$cons, interval, spawns),
					existing,
					kills);
			});
		var bothStep = F4(
			function (interval, taggers, id, _v3) {
				var spawns = _v3.a;
				var existing = _v3.b;
				var kills = _v3.c;
				return _Utils_Tuple3(
					spawns,
					A3($elm$core$Dict$insert, interval, id, existing),
					kills);
			});
		var _v1 = A6(
			$elm$core$Dict$merge,
			leftStep,
			bothStep,
			rightStep,
			newTaggers,
			processes,
			_Utils_Tuple3(
				_List_Nil,
				$elm$core$Dict$empty,
				$elm$core$Task$succeed(0)));
		var spawnList = _v1.a;
		var existingDict = _v1.b;
		var killTask = _v1.c;
		return A2(
			$elm$core$Task$andThen,
			function (newProcesses) {
				return $elm$core$Task$succeed(
					A2($elm$time$Time$State, newTaggers, newProcesses));
			},
			A2(
				$elm$core$Task$andThen,
				function (_v2) {
					return A3($elm$time$Time$spawnHelp, router, spawnList, existingDict);
				},
				killTask));
	});
var $elm$time$Time$now = _Time_now($elm$time$Time$millisToPosix);
var $elm$time$Time$onSelfMsg = F3(
	function (router, interval, state) {
		var _v0 = A2($elm$core$Dict$get, interval, state.e_);
		if (_v0.$ === 1) {
			return $elm$core$Task$succeed(state);
		} else {
			var taggers = _v0.a;
			var tellTaggers = function (time) {
				return $elm$core$Task$sequence(
					A2(
						$elm$core$List$map,
						function (tagger) {
							return A2(
								$elm$core$Platform$sendToApp,
								router,
								tagger(time));
						},
						taggers));
			};
			return A2(
				$elm$core$Task$andThen,
				function (_v1) {
					return $elm$core$Task$succeed(state);
				},
				A2($elm$core$Task$andThen, tellTaggers, $elm$time$Time$now));
		}
	});
var $elm$core$Basics$composeL = F3(
	function (g, f, x) {
		return g(
			f(x));
	});
var $elm$time$Time$subMap = F2(
	function (f, _v0) {
		var interval = _v0.a;
		var tagger = _v0.b;
		return A2(
			$elm$time$Time$Every,
			interval,
			A2($elm$core$Basics$composeL, f, tagger));
	});
_Platform_effectManagers['Time'] = _Platform_createManager($elm$time$Time$init, $elm$time$Time$onEffects, $elm$time$Time$onSelfMsg, 0, $elm$time$Time$subMap);
var $elm$time$Time$subscription = _Platform_leaf('Time');
var $elm$time$Time$every = F2(
	function (interval, tagger) {
		return $elm$time$Time$subscription(
			A2($elm$time$Time$Every, interval, tagger));
	});
var $author$project$Cache$got = _Platform_incomingPort('got', $elm$json$Json$Decode$value);
var $author$project$Transport$lineIn = _Platform_incomingPort('lineIn', $elm$json$Json$Decode$string);
var $author$project$Transport$linkState = _Platform_incomingPort('linkState', $elm$json$Json$Decode$string);
var $elm$core$Maybe$map = F2(
	function (f, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return $elm$core$Maybe$Just(
				f(value));
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Transport$Absent = 2;
var $author$project$Transport$Busy = 1;
var $author$project$Transport$Lost = 3;
var $author$project$Transport$Open = 0;
var $author$project$Transport$parseLink = function (s) {
	switch (s) {
		case 'open':
			return 0;
		case 'busy':
			return 1;
		case 'absent':
			return 2;
		case 'unsupported':
			return 4;
		default:
			return 3;
	}
};
var $author$project$Model$pollMs = 33;
var $elm$core$Maybe$withDefault = F2(
	function (_default, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return value;
		} else {
			return _default;
		}
	});
var $author$project$Transport$writeFailed = _Platform_incomingPort('writeFailed', $elm$json$Json$Decode$string);
var $author$project$Model$subscriptions = $elm$core$Platform$Sub$batch(
	_List_fromArray(
		[
			$author$project$Transport$lineIn($author$project$Model$Line),
			$author$project$Transport$linkState(
			A2($elm$core$Basics$composeR, $author$project$Transport$parseLink, $author$project$Model$LinkChanged)),
			$author$project$Cache$got(
			A2(
				$elm$core$Basics$composeR,
				$author$project$Cache$decode,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$Maybe$map($author$project$Model$Recalled),
					$elm$core$Maybe$withDefault($author$project$Model$RecallGarbled)))),
			$author$project$Transport$writeFailed($author$project$Model$WriteFailed),
			A2($elm$time$Time$every, $author$project$Model$pollMs, $author$project$Model$Tick)
		]));
var $author$project$Tape$Types$FromJs = function (a) {
	return {$: 0, a: a};
};
var $author$project$Tape$tapeIn = _Platform_incomingPort('tapeIn', $elm$json$Json$Decode$value);
var $author$project$Tape$subscriptions = $author$project$Tape$tapeIn($author$project$Tape$Types$FromJs);
var $author$project$Update$Types$FromJs = function (a) {
	return {$: 0, a: a};
};
var $author$project$Update$subscriptions = $author$project$Update$updateIn($author$project$Update$Types$FromJs);
var $author$project$View$EnginePage$BayMsg = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$View$EnginePage$Frame = {$: 5};
var $author$project$View$EnginePage$Hand = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Dict$isEmpty = function (dict) {
	if (dict.$ === -2) {
		return true;
	} else {
		return false;
	}
};
var $author$project$Ui$Control$isEmpty = function (_v0) {
	var d = _v0;
	return $elm$core$Dict$isEmpty(d.aX);
};
var $elm$core$Basics$not = _Basics_not;
var $author$project$View$EnginePage$watching = function (state) {
	var _v0 = state.H;
	if (!_v0.$) {
		if (_v0.a.b) {
			var _v1 = _v0.a;
			return true;
		} else {
			return false;
		}
	} else {
		return false;
	}
};
var $author$project$View$EnginePage$framed = function (s) {
	return (!($author$project$Ui$Control$isEmpty(s.af) && $elm$core$Dict$isEmpty(s.ak))) || $author$project$View$EnginePage$watching(s);
};
var $elm$core$Platform$Sub$none = $elm$core$Platform$Sub$batch(_List_Nil);
var $elm$browser$Browser$AnimationManager$Time = function (a) {
	return {$: 0, a: a};
};
var $elm$browser$Browser$AnimationManager$State = F3(
	function (subs, request, oldTime) {
		return {dp: oldTime, eM: request, eZ: subs};
	});
var $elm$browser$Browser$AnimationManager$init = $elm$core$Task$succeed(
	A3($elm$browser$Browser$AnimationManager$State, _List_Nil, $elm$core$Maybe$Nothing, 0));
var $elm$browser$Browser$AnimationManager$now = _Browser_now(0);
var $elm$browser$Browser$AnimationManager$rAF = _Browser_rAF(0);
var $elm$browser$Browser$AnimationManager$onEffects = F3(
	function (router, subs, _v0) {
		var request = _v0.eM;
		var oldTime = _v0.dp;
		var _v1 = _Utils_Tuple2(request, subs);
		if (_v1.a.$ === 1) {
			if (!_v1.b.b) {
				var _v2 = _v1.a;
				return $elm$browser$Browser$AnimationManager$init;
			} else {
				var _v4 = _v1.a;
				return A2(
					$elm$core$Task$andThen,
					function (pid) {
						return A2(
							$elm$core$Task$andThen,
							function (time) {
								return $elm$core$Task$succeed(
									A3(
										$elm$browser$Browser$AnimationManager$State,
										subs,
										$elm$core$Maybe$Just(pid),
										time));
							},
							$elm$browser$Browser$AnimationManager$now);
					},
					$elm$core$Process$spawn(
						A2(
							$elm$core$Task$andThen,
							$elm$core$Platform$sendToSelf(router),
							$elm$browser$Browser$AnimationManager$rAF)));
			}
		} else {
			if (!_v1.b.b) {
				var pid = _v1.a.a;
				return A2(
					$elm$core$Task$andThen,
					function (_v3) {
						return $elm$browser$Browser$AnimationManager$init;
					},
					$elm$core$Process$kill(pid));
			} else {
				return $elm$core$Task$succeed(
					A3($elm$browser$Browser$AnimationManager$State, subs, request, oldTime));
			}
		}
	});
var $elm$browser$Browser$AnimationManager$onSelfMsg = F3(
	function (router, newTime, _v0) {
		var subs = _v0.eZ;
		var oldTime = _v0.dp;
		var send = function (sub) {
			if (!sub.$) {
				var tagger = sub.a;
				return A2(
					$elm$core$Platform$sendToApp,
					router,
					tagger(
						$elm$time$Time$millisToPosix(newTime)));
			} else {
				var tagger = sub.a;
				return A2(
					$elm$core$Platform$sendToApp,
					router,
					tagger(newTime - oldTime));
			}
		};
		return A2(
			$elm$core$Task$andThen,
			function (pid) {
				return A2(
					$elm$core$Task$andThen,
					function (_v1) {
						return $elm$core$Task$succeed(
							A3(
								$elm$browser$Browser$AnimationManager$State,
								subs,
								$elm$core$Maybe$Just(pid),
								newTime));
					},
					$elm$core$Task$sequence(
						A2($elm$core$List$map, send, subs)));
			},
			$elm$core$Process$spawn(
				A2(
					$elm$core$Task$andThen,
					$elm$core$Platform$sendToSelf(router),
					$elm$browser$Browser$AnimationManager$rAF)));
	});
var $elm$browser$Browser$AnimationManager$Delta = function (a) {
	return {$: 1, a: a};
};
var $elm$browser$Browser$AnimationManager$subMap = F2(
	function (func, sub) {
		if (!sub.$) {
			var tagger = sub.a;
			return $elm$browser$Browser$AnimationManager$Time(
				A2($elm$core$Basics$composeL, func, tagger));
		} else {
			var tagger = sub.a;
			return $elm$browser$Browser$AnimationManager$Delta(
				A2($elm$core$Basics$composeL, func, tagger));
		}
	});
_Platform_effectManagers['Browser.AnimationManager'] = _Platform_createManager($elm$browser$Browser$AnimationManager$init, $elm$browser$Browser$AnimationManager$onEffects, $elm$browser$Browser$AnimationManager$onSelfMsg, 0, $elm$browser$Browser$AnimationManager$subMap);
var $elm$browser$Browser$AnimationManager$subscription = _Platform_leaf('Browser.AnimationManager');
var $elm$browser$Browser$AnimationManager$onAnimationFrame = function (tagger) {
	return $elm$browser$Browser$AnimationManager$subscription(
		$elm$browser$Browser$AnimationManager$Time(tagger));
};
var $elm$browser$Browser$Events$onAnimationFrame = $elm$browser$Browser$AnimationManager$onAnimationFrame;
var $author$project$Ui$Control$Moved = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Control$Released = {$: 2};
var $elm$json$Json$Decode$float = _Json_decodeFloat;
var $elm$browser$Browser$Events$Document = 0;
var $elm$browser$Browser$Events$MySub = F3(
	function (a, b, c) {
		return {$: 0, a: a, b: b, c: c};
	});
var $elm$browser$Browser$Events$State = F2(
	function (subs, pids) {
		return {eC: pids, eZ: subs};
	});
var $elm$browser$Browser$Events$init = $elm$core$Task$succeed(
	A2($elm$browser$Browser$Events$State, _List_Nil, $elm$core$Dict$empty));
var $elm$browser$Browser$Events$nodeToKey = function (node) {
	if (!node) {
		return 'd_';
	} else {
		return 'w_';
	}
};
var $elm$browser$Browser$Events$addKey = function (sub) {
	var node = sub.a;
	var name = sub.b;
	return _Utils_Tuple2(
		_Utils_ap(
			$elm$browser$Browser$Events$nodeToKey(node),
			name),
		sub);
};
var $elm$core$Dict$fromList = function (assocs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, dict) {
				var key = _v0.a;
				var value = _v0.b;
				return A3($elm$core$Dict$insert, key, value, dict);
			}),
		$elm$core$Dict$empty,
		assocs);
};
var $elm$browser$Browser$Events$Event = F2(
	function (key, event) {
		return {d4: event, eg: key};
	});
var $elm$browser$Browser$Events$spawn = F3(
	function (router, key, _v0) {
		var node = _v0.a;
		var name = _v0.b;
		var actualNode = function () {
			if (!node) {
				return _Browser_doc;
			} else {
				return _Browser_window;
			}
		}();
		return A2(
			$elm$core$Task$map,
			function (value) {
				return _Utils_Tuple2(key, value);
			},
			A3(
				_Browser_on,
				actualNode,
				name,
				function (event) {
					return A2(
						$elm$core$Platform$sendToSelf,
						router,
						A2($elm$browser$Browser$Events$Event, key, event));
				}));
	});
var $elm$core$Dict$union = F2(
	function (t1, t2) {
		return A3($elm$core$Dict$foldl, $elm$core$Dict$insert, t2, t1);
	});
var $elm$browser$Browser$Events$onEffects = F3(
	function (router, subs, state) {
		var stepRight = F3(
			function (key, sub, _v6) {
				var deads = _v6.a;
				var lives = _v6.b;
				var news = _v6.c;
				return _Utils_Tuple3(
					deads,
					lives,
					A2(
						$elm$core$List$cons,
						A3($elm$browser$Browser$Events$spawn, router, key, sub),
						news));
			});
		var stepLeft = F3(
			function (_v4, pid, _v5) {
				var deads = _v5.a;
				var lives = _v5.b;
				var news = _v5.c;
				return _Utils_Tuple3(
					A2($elm$core$List$cons, pid, deads),
					lives,
					news);
			});
		var stepBoth = F4(
			function (key, pid, _v2, _v3) {
				var deads = _v3.a;
				var lives = _v3.b;
				var news = _v3.c;
				return _Utils_Tuple3(
					deads,
					A3($elm$core$Dict$insert, key, pid, lives),
					news);
			});
		var newSubs = A2($elm$core$List$map, $elm$browser$Browser$Events$addKey, subs);
		var _v0 = A6(
			$elm$core$Dict$merge,
			stepLeft,
			stepBoth,
			stepRight,
			state.eC,
			$elm$core$Dict$fromList(newSubs),
			_Utils_Tuple3(_List_Nil, $elm$core$Dict$empty, _List_Nil));
		var deadPids = _v0.a;
		var livePids = _v0.b;
		var makeNewPids = _v0.c;
		return A2(
			$elm$core$Task$andThen,
			function (pids) {
				return $elm$core$Task$succeed(
					A2(
						$elm$browser$Browser$Events$State,
						newSubs,
						A2(
							$elm$core$Dict$union,
							livePids,
							$elm$core$Dict$fromList(pids))));
			},
			A2(
				$elm$core$Task$andThen,
				function (_v1) {
					return $elm$core$Task$sequence(makeNewPids);
				},
				$elm$core$Task$sequence(
					A2($elm$core$List$map, $elm$core$Process$kill, deadPids))));
	});
var $elm$core$List$maybeCons = F3(
	function (f, mx, xs) {
		var _v0 = f(mx);
		if (!_v0.$) {
			var x = _v0.a;
			return A2($elm$core$List$cons, x, xs);
		} else {
			return xs;
		}
	});
var $elm$core$List$filterMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			$elm$core$List$maybeCons(f),
			_List_Nil,
			xs);
	});
var $elm$browser$Browser$Events$onSelfMsg = F3(
	function (router, _v0, state) {
		var key = _v0.eg;
		var event = _v0.d4;
		var toMessage = function (_v2) {
			var subKey = _v2.a;
			var _v3 = _v2.b;
			var node = _v3.a;
			var name = _v3.b;
			var decoder = _v3.c;
			return _Utils_eq(subKey, key) ? A2(_Browser_decodeEvent, decoder, event) : $elm$core$Maybe$Nothing;
		};
		var messages = A2($elm$core$List$filterMap, toMessage, state.eZ);
		return A2(
			$elm$core$Task$andThen,
			function (_v1) {
				return $elm$core$Task$succeed(state);
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Platform$sendToApp(router),
					messages)));
	});
var $elm$browser$Browser$Events$subMap = F2(
	function (func, _v0) {
		var node = _v0.a;
		var name = _v0.b;
		var decoder = _v0.c;
		return A3(
			$elm$browser$Browser$Events$MySub,
			node,
			name,
			A2($elm$json$Json$Decode$map, func, decoder));
	});
_Platform_effectManagers['Browser.Events'] = _Platform_createManager($elm$browser$Browser$Events$init, $elm$browser$Browser$Events$onEffects, $elm$browser$Browser$Events$onSelfMsg, 0, $elm$browser$Browser$Events$subMap);
var $elm$browser$Browser$Events$subscription = _Platform_leaf('Browser.Events');
var $elm$browser$Browser$Events$on = F3(
	function (node, name, decoder) {
		return $elm$browser$Browser$Events$subscription(
			A3($elm$browser$Browser$Events$MySub, node, name, decoder));
	});
var $elm$browser$Browser$Events$onMouseMove = A2($elm$browser$Browser$Events$on, 0, 'mousemove');
var $elm$browser$Browser$Events$onMouseUp = A2($elm$browser$Browser$Events$on, 0, 'mouseup');
var $author$project$Ui$Control$subscriptions = function (held) {
	if (held.$ === 1) {
		return $elm$core$Platform$Sub$batch(
			_List_fromArray(
				[
					$elm$browser$Browser$Events$onMouseMove(
					A2(
						$elm$json$Json$Decode$map,
						$author$project$Ui$Control$Moved,
						A2($elm$json$Json$Decode$field, 'clientY', $elm$json$Json$Decode$float))),
					$elm$browser$Browser$Events$onMouseUp(
					$elm$json$Json$Decode$succeed($author$project$Ui$Control$Released))
				]));
	} else {
		return $elm$core$Platform$Sub$none;
	}
};
var $author$project$Ui$PatchBay$Cancel = {$: 3};
var $author$project$Ui$PatchBay$subscriptions = function (_v0) {
	var b = _v0;
	var _v1 = b.aR;
	if (!_v1.$) {
		return $elm$browser$Browser$Events$onMouseUp(
			$elm$json$Json$Decode$succeed($author$project$Ui$PatchBay$Cancel));
	} else {
		return $elm$core$Platform$Sub$none;
	}
};
var $elm$core$Dict$values = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, valueList) {
				return A2($elm$core$List$cons, value, valueList);
			}),
		_List_Nil,
		dict);
};
var $author$project$View$EnginePage$subscriptions = function (s) {
	return $elm$core$Platform$Sub$batch(
		_List_fromArray(
			[
				A2(
				$elm$core$Platform$Sub$map,
				$author$project$View$EnginePage$Hand,
				$author$project$Ui$Control$subscriptions(s.a0)),
				$author$project$View$EnginePage$framed(s) ? $elm$browser$Browser$Events$onAnimationFrame(
				function (_v0) {
					return $author$project$View$EnginePage$Frame;
				}) : $elm$core$Platform$Sub$none,
				$elm$core$Platform$Sub$batch(
				A2(
					$elm$core$List$map,
					function (_v1) {
						var id = _v1.a;
						var bay = _v1.b;
						return A2(
							$elm$core$Platform$Sub$map,
							$author$project$View$EnginePage$BayMsg(id),
							$author$project$Ui$PatchBay$subscriptions(bay));
					},
					$elm$core$Dict$values(s.a_)))
			]));
};
var $author$project$Main$subscriptions = function (app) {
	var _v0 = app.ab;
	switch (_v0.$) {
		case 1:
			return $elm$core$Platform$Sub$batch(
				_List_fromArray(
					[
						A2($elm$core$Platform$Sub$map, $author$project$Main$Updating, $author$project$Update$subscriptions),
						A2(
						$elm$core$Platform$Sub$map,
						$author$project$Main$Page,
						$author$project$View$EnginePage$subscriptions(app.bM))
					]));
		case 2:
			return $elm$core$Platform$Sub$batch(
				_List_fromArray(
					[
						A2($elm$core$Platform$Sub$map, $author$project$Main$Taping, $author$project$Tape$subscriptions),
						A2(
						$elm$core$Platform$Sub$map,
						$author$project$Main$Page,
						$author$project$View$EnginePage$subscriptions(app.bM))
					]));
		default:
			return $elm$core$Platform$Sub$batch(
				_List_fromArray(
					[
						A2($elm$core$Platform$Sub$map, $author$project$Main$Unit, $author$project$Model$subscriptions),
						A2(
						$elm$core$Platform$Sub$map,
						$author$project$Main$Page,
						$author$project$View$EnginePage$subscriptions(app.bM)),
						A2($author$project$Update$latestSub, $author$project$Main$LatestIs, $author$project$Main$Ignore)
					]));
	}
};
var $author$project$Update$Types$Newer = 0;
var $author$project$Main$Offered = function (a) {
	return {$: 2, a: a};
};
var $author$project$View$EnginePage$OpenUpdate = {$: 10};
var $author$project$Main$Settled = {$: 3};
var $author$project$Main$TapePanel = function (a) {
	return {$: 2, a: a};
};
var $author$project$Main$UpdatePanel = function (a) {
	return {$: 1, a: a};
};
var $author$project$Main$Asking = function (a) {
	return {$: 1, a: a};
};
var $elm$json$Json$Encode$object = function (pairs) {
	return _Json_wrap(
		A3(
			$elm$core$List$foldl,
			F2(
				function (_v0, obj) {
					var k = _v0.a;
					var v = _v0.b;
					return A3(_Json_addField, k, v, obj);
				}),
			_Json_emptyObject(0),
			pairs));
};
var $elm$json$Json$Encode$string = _Json_wrap;
var $author$project$Update$updateOut = _Platform_outgoingPort('updateOut', $elm$core$Basics$identity);
var $author$project$Update$askLatest = $author$project$Update$updateOut(
	$elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'op',
				$elm$json$Json$Encode$string('latest'))
			])));
var $author$project$Model$Following = {$: 4};
var $author$project$Model$ViaSimulator = 1;
var $author$project$Unit$engineName = function (e) {
	switch (e) {
		case 0:
			return 'ALGO';
		case 1:
			return 'MODAL';
		case 2:
			return 'VA';
		case 3:
			return 'TAPE';
		default:
			return 'DRUM';
	}
};
var $elm$core$Maybe$map2 = F3(
	function (func, ma, mb) {
		if (ma.$ === 1) {
			return $elm$core$Maybe$Nothing;
		} else {
			var a = ma.a;
			if (mb.$ === 1) {
				return $elm$core$Maybe$Nothing;
			} else {
				var b = mb.a;
				return $elm$core$Maybe$Just(
					A2(func, a, b));
			}
		}
	});
var $author$project$Unit$partNumber = function (p) {
	switch (p) {
		case 0:
			return 1;
		case 1:
			return 2;
		case 2:
			return 3;
		case 3:
			return 4;
		case 4:
			return 5;
		default:
			return 6;
	}
};
var $author$project$Protocol$EngineSchema = function (a) {
	return {$: 0, a: a};
};
var $author$project$Protocol$MatrixSchema = function (a) {
	return {$: 2, a: a};
};
var $elm$core$Dict$member = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$get, key, dict);
		if (!_v0.$) {
			return true;
		} else {
			return false;
		}
	});
var $elm$core$Set$member = F2(
	function (key, _v0) {
		var dict = _v0;
		return A2($elm$core$Dict$member, key, dict);
	});
var $author$project$Protocol$schemaToken = function (s) {
	switch (s.$) {
		case 0:
			var e = s.a;
			return $author$project$Unit$engineName(e);
		case 1:
			return 'MIXER';
		case 2:
			var e = s.a;
			return 'MTX-' + $author$project$Unit$engineName(e);
		case 3:
			return 'SETTINGS';
		case 4:
			return 'MAP';
		default:
			return 'ORBIT';
	}
};
var $author$project$Model$unchecked = function (m) {
	var _v0 = m.o;
	if (!_v0.$) {
		var e = _v0.a;
		return !(A2(
			$elm$core$Set$member,
			$author$project$Protocol$schemaToken(
				$author$project$Protocol$EngineSchema(e)),
			m.M) && A2(
			$elm$core$Set$member,
			$author$project$Protocol$schemaToken(
				$author$project$Protocol$MatrixSchema(e)),
			m.M));
	} else {
		return false;
	}
};
var $author$project$Model$status = function (m) {
	return (_Utils_eq(
		m.f_,
		$elm$core$Maybe$Just(0)) && (_Utils_eq(m.b, $author$project$Model$Following) && (_Utils_eq(m.aJ, m.o) && (!$author$project$Model$unchecked(m))))) ? A3(
		$elm$core$Maybe$map2,
		F2(
			function (p, e) {
				return A2(
					$elm$core$String$join,
					' · ',
					_List_fromArray(
						[
							_Utils_eq(
							m.gD,
							$elm$core$Maybe$Just(1)) ? 'SIMULATOR' : 'UNIT',
							'PART ' + $elm$core$String$fromInt(
							$author$project$Unit$partNumber(p)),
							$author$project$Unit$engineName(e)
						]));
			}),
		m.ez,
		m.o) : $elm$core$Maybe$Nothing;
};
var $author$project$Main$firmware = function (unit) {
	return A2(
		$elm$core$Maybe$andThen,
		function (_v0) {
			return unit.fG;
		},
		$author$project$Model$status(unit));
};
var $author$project$Main$asking = F2(
	function (unit, offer) {
		var _v0 = _Utils_Tuple3(
			offer,
			$author$project$Main$firmware(unit),
			unit.gD);
		switch (_v0.a.$) {
			case 0:
				if (((!_v0.b.$) && (!_v0.c.$)) && (!_v0.c.a)) {
					var _v1 = _v0.a;
					var have = _v0.b.a;
					var _v2 = _v0.c.a;
					return _Utils_Tuple2(
						$author$project$Main$Asking(have),
						$author$project$Update$askLatest);
				} else {
					var _v3 = _v0.a;
					return _Utils_Tuple2(offer, $elm$core$Platform$Cmd$none);
				}
			case 1:
				return _Utils_Tuple2(offer, $elm$core$Platform$Cmd$none);
			case 2:
				return _Utils_Tuple2(offer, $elm$core$Platform$Cmd$none);
			default:
				var _v4 = _v0.a;
				return _Utils_Tuple2(offer, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Tape$Types$Begin = {$: 0};
var $author$project$Tape$Card$FactoryPending = {$: 0};
var $author$project$Tape$Types$Idle = {$: 0};
var $author$project$Tape$Types$Model = $elm$core$Basics$identity;
var $author$project$Tape$Card$NotRead = {$: 0};
var $author$project$Tape$Types$Opening = {$: 0};
var $author$project$Tape$Types$ToJs = function (a) {
	return {$: 0, a: a};
};
var $author$project$Tape$Types$Unlinked = 1;
var $author$project$Tape$Types$QuietOver = function (a) {
	return {$: 3, a: a};
};
var $author$project$Tape$Types$TimedOut = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Step$drainMs = 6000;
var $author$project$Tape$Settings$argsFrom = function (_v0) {
	var made = _v0;
	return made.c3;
};
var $author$project$Tape$Settings$argsLines = function (_v0) {
	var made = _v0;
	return made.eo;
};
var $author$project$Tape$Settings$argsTo = function (_v0) {
	var made = _v0;
	return made.dK;
};
var $elm$json$Json$Encode$int = _Json_wrap;
var $elm$json$Json$Encode$list = F2(
	function (func, entries) {
		return _Json_wrap(
			A3(
				$elm$core$List$foldl,
				_Json_addEntry(func),
				_Json_emptyArray(0),
				entries));
	});
var $author$project$Tape$Wire$encode = function (request) {
	var op = F2(
		function (name, rest) {
			return $elm$json$Json$Encode$object(
				A2(
					$elm$core$List$cons,
					_Utils_Tuple2(
						'op',
						$elm$json$Json$Encode$string(name)),
					rest));
		});
	switch (request.$) {
		case 0:
			return A2(op, 'begin', _List_Nil);
		case 1:
			return A2(op, 'choose', _List_Nil);
		case 2:
			return A2(op, 'read', _List_Nil);
		case 3:
			var number = request.a;
			var made = request.b;
			return A2(
				op,
				'convert',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'id',
						$elm$json$Json$Encode$int(number)),
						_Utils_Tuple2(
						'args',
						A2(
							$elm$json$Json$Encode$list,
							$elm$json$Json$Encode$string,
							$author$project$Tape$Settings$argsLines(made))),
						_Utils_Tuple2(
						'from',
						$elm$json$Json$Encode$int(
							$author$project$Tape$Settings$argsFrom(made))),
						_Utils_Tuple2(
						'to',
						$elm$json$Json$Encode$int(
							$author$project$Tape$Settings$argsTo(made)))
					]));
		case 4:
			return A2(op, 'play', _List_Nil);
		case 5:
			return A2(op, 'stop', _List_Nil);
		case 6:
			var line = request.a;
			return A2(
				op,
				'line',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'line',
						$elm$json$Json$Encode$string(line))
					]));
		case 7:
			var index = request.a;
			return A2(
				op,
				'chunk',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'index',
						$elm$json$Json$Encode$int(index))
					]));
		case 8:
			return A2(op, 'abort', _List_Nil);
		default:
			return A2(op, 'end', _List_Nil);
	}
};
var $author$project$Tape$Step$replyWaitMs = 35000;
var $author$project$Tape$Step$settleMs = 300;
var $elm$core$Process$sleep = _Process_sleep;
var $author$project$Tape$tapeOut = _Platform_outgoingPort('tapeOut', $elm$core$Basics$identity);
var $author$project$Tape$one = function (request) {
	switch (request.$) {
		case 0:
			var ask = request.a;
			return $author$project$Tape$tapeOut(
				$author$project$Tape$Wire$encode(ask));
		case 1:
			var tick = request.a;
			return A2(
				$elm$core$Task$perform,
				function (_v1) {
					return $author$project$Tape$Types$TimedOut(tick);
				},
				$elm$core$Process$sleep($author$project$Tape$Step$replyWaitMs));
		case 2:
			var number = request.a;
			return A2(
				$elm$core$Task$perform,
				function (_v2) {
					return $author$project$Tape$Types$QuietOver(number);
				},
				$elm$core$Process$sleep($author$project$Tape$Step$replyWaitMs));
		case 3:
			var drain = request.a;
			return A2(
				$elm$core$Task$perform,
				function (_v3) {
					return $author$project$Tape$Types$QuietOver(drain);
				},
				$elm$core$Process$sleep($author$project$Tape$Step$drainMs));
		default:
			var drain = request.a;
			return A2(
				$elm$core$Task$perform,
				function (_v4) {
					return $author$project$Tape$Types$QuietOver(drain);
				},
				$elm$core$Process$sleep($author$project$Tape$Step$settleMs));
	}
};
var $author$project$Tape$send = function (reqs) {
	return $elm$core$Platform$Cmd$batch(
		A2($elm$core$List$map, $author$project$Tape$one, reqs));
};
var $author$project$Tape$begin = _Utils_Tuple2(
	{fl: $author$project$Tape$Card$NotRead, fp: $author$project$Tape$Types$Idle, fx: 0, fD: $author$project$Tape$Card$FactoryPending, f_: 1, bg: $elm$core$Dict$empty, b: $author$project$Tape$Types$Opening, gy: 0},
	$author$project$Tape$send(
		_List_fromArray(
			[
				$author$project$Tape$Types$ToJs($author$project$Tape$Types$Begin)
			])));
var $author$project$Update$Types$Begin = {$: 0};
var $author$project$Update$Types$Connected = 0;
var $author$project$Update$Types$Model = $elm$core$Basics$identity;
var $author$project$Update$Types$Opening = {$: 0};
var $author$project$Update$Types$TDfu = 6;
var $author$project$Update$Types$TPut = 3;
var $author$project$Update$Types$TPutBin = 4;
var $elm$json$Json$Encode$bool = _Json_wrap;
var $author$project$Update$Wire$ticketId = function (which) {
	switch (which) {
		case 0:
			return 'status';
		case 1:
			return 'project';
		case 2:
			return 'save';
		case 4:
			return 'putbin';
		case 5:
			return 'self';
		case 3:
			return 'put';
		case 6:
			return 'dfu';
		case 7:
			return 'install';
		default:
			return 'verify';
	}
};
var $elm$json$Json$Encode$null = _Json_encodeNull;
var $author$project$Update$Wire$unitValue = function (unit) {
	return A2(
		$elm$core$Maybe$withDefault,
		$elm$json$Json$Encode$null,
		A2($elm$core$Maybe$map, $elm$json$Json$Encode$string, unit));
};
var $author$project$Update$Wire$encode = function (request) {
	var op = F2(
		function (name, rest) {
			return $elm$json$Json$Encode$object(
				A2(
					$elm$core$List$cons,
					_Utils_Tuple2(
						'op',
						$elm$json$Json$Encode$string(name)),
					rest));
		});
	switch (request.$) {
		case 0:
			return A2(op, 'begin', _List_Nil);
		case 1:
			return A2(
				op,
				'release',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'how',
						$elm$json$Json$Encode$string('latest'))
					]));
		case 2:
			return A2(
				op,
				'release',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'how',
						$elm$json$Json$Encode$string('choose'))
					]));
		case 3:
			var which = request.a;
			var line = request.b;
			var wait = request.c;
			var delay = request.d;
			var unit = request.e;
			return A2(
				op,
				'ask',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'id',
						$elm$json$Json$Encode$string(
							$author$project$Update$Wire$ticketId(which))),
						_Utils_Tuple2(
						'line',
						$elm$json$Json$Encode$string(line)),
						_Utils_Tuple2(
						'wait',
						$elm$json$Json$Encode$int(wait)),
						_Utils_Tuple2(
						'delay',
						$elm$json$Json$Encode$int(delay)),
						_Utils_Tuple2(
						'unit',
						$author$project$Update$Wire$unitValue(unit))
					]));
		case 4:
			var rel = request.a;
			var unit = request.b;
			return A2(
				op,
				'put',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'id',
						$elm$json$Json$Encode$string(
							$author$project$Update$Wire$ticketId(3))),
						_Utils_Tuple2(
						'file',
						$elm$json$Json$Encode$string('bk2')),
						_Utils_Tuple2(
						'seal',
						$elm$json$Json$Encode$string(rel.dx)),
						_Utils_Tuple2(
						'sha',
						$elm$json$Json$Encode$string(rel.fi)),
						_Utils_Tuple2(
						'unit',
						$author$project$Update$Wire$unitValue(unit))
					]));
		case 5:
			var rel = request.a;
			var remote = request.b;
			var unit = request.c;
			return A2(
				op,
				'put',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'id',
						$elm$json$Json$Encode$string(
							$author$project$Update$Wire$ticketId(4))),
						_Utils_Tuple2(
						'file',
						$elm$json$Json$Encode$string('bin')),
						_Utils_Tuple2(
						'remote',
						$elm$json$Json$Encode$string(remote)),
						_Utils_Tuple2(
						'seal',
						$elm$json$Json$Encode$string(rel.dx)),
						_Utils_Tuple2(
						'sha',
						$elm$json$Json$Encode$string(rel.fg)),
						_Utils_Tuple2(
						'unit',
						$author$project$Update$Wire$unitValue(unit))
					]));
		case 6:
			var unit = request.a;
			return A2(
				op,
				'dfu',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'id',
						$elm$json$Json$Encode$string(
							$author$project$Update$Wire$ticketId(6))),
						_Utils_Tuple2(
						'unit',
						$author$project$Update$Wire$unitValue(unit))
					]));
		case 7:
			var secs = request.a;
			return A2(
				op,
				'findDevice',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'secs',
						$elm$json$Json$Encode$int(secs))
					]));
		case 8:
			return A2(op, 'pickDevice', _List_Nil);
		case 9:
			var rel = request.a;
			return A2(
				op,
				'write',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'seal',
						$elm$json$Json$Encode$string(rel.dx)),
						_Utils_Tuple2(
						'sha',
						$elm$json$Json$Encode$string(rel.fg))
					]));
		case 10:
			var secs = request.a;
			var restart = request.b;
			var unit = request.c;
			return A2(
				op,
				'back',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'secs',
						$elm$json$Json$Encode$int(secs)),
						_Utils_Tuple2(
						'restart',
						$elm$json$Json$Encode$bool(restart)),
						_Utils_Tuple2(
						'unit',
						$author$project$Update$Wire$unitValue(unit))
					]));
		case 11:
			return A2(op, 'pickPort', _List_Nil);
		case 12:
			var on = request.a;
			return A2(
				op,
				'hold',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'on',
						$elm$json$Json$Encode$bool(on))
					]));
		default:
			return A2(op, 'end', _List_Nil);
	}
};
var $author$project$Update$send = function (reqs) {
	return $elm$core$Platform$Cmd$batch(
		A2(
			$elm$core$List$map,
			A2($elm$core$Basics$composeR, $author$project$Update$Wire$encode, $author$project$Update$updateOut),
			reqs));
};
var $author$project$Update$begin = _Utils_Tuple2(
	{eq: 0, b: $author$project$Update$Types$Opening, e4: true, e7: false},
	$author$project$Update$send(
		_List_fromArray(
			[$author$project$Update$Types$Begin])));
var $author$project$Update$Types$Stuck = 1;
var $author$project$Update$beginStuck = _Utils_Tuple2(
	{eq: 1, b: $author$project$Update$Types$Opening, e4: true, e7: false},
	$author$project$Update$send(
		_List_fromArray(
			[$author$project$Update$Types$Begin])));
var $author$project$Model$seat = function (m) {
	return m.ad;
};
var $author$project$View$EnginePage$DescribedDefault = function (a) {
	return {$: 1, a: a};
};
var $author$project$View$EnginePage$unwatched = function (source) {
	if (!source.$) {
		return $author$project$View$EnginePage$UnitDefault(_List_Nil);
	} else {
		var firmware = source.a;
		return $author$project$View$EnginePage$DescribedDefault(firmware);
	}
};
var $author$project$View$EnginePage$follow = F2(
	function (model, previous) {
		var state = function () {
			var _v0 = previous.H;
			if (_v0.$ === 1) {
				var firmware = _v0.a;
				return _Utils_eq(firmware, model.fG) ? previous : _Utils_update(
					previous,
					{
						H: $author$project$View$EnginePage$UnitDefault(_List_Nil)
					});
			} else {
				return previous;
			}
		}();
		return _Utils_eq(
			state.ad,
			$elm$core$Maybe$Just(
				$author$project$Model$seat(model))) ? state : _Utils_update(
			state,
			{
				H: $author$project$View$EnginePage$unwatched(state.H),
				a0: $author$project$Ui$Control$idle,
				bF: $author$project$Ui$Menu$shut,
				ak: $elm$core$Dict$empty,
				ad: $elm$core$Maybe$Just(
					$author$project$Model$seat(model)),
				af: $author$project$Ui$Control$empty
			});
	});
var $elm$core$Platform$Cmd$map = _Platform_map;
var $elm$core$List$isEmpty = function (xs) {
	if (!xs.b) {
		return true;
	} else {
		return false;
	}
};
var $elm$core$Tuple$mapSecond = F2(
	function (func, _v0) {
		var x = _v0.a;
		var y = _v0.b;
		return _Utils_Tuple2(
			x,
			func(y));
	});
var $author$project$Transport$connectSerial = _Platform_outgoingPort(
	'connectSerial',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Transport$connectSocket = _Platform_outgoingPort('connectSocket', $elm$json$Json$Encode$string);
var $author$project$Model$opening = function (msg) {
	switch (msg.$) {
		case 6:
			if (!msg.a) {
				var _v1 = msg.a;
				return $author$project$Transport$connectSerial(0);
			} else {
				var _v2 = msg.a;
				return $author$project$Transport$connectSocket('ws://127.0.0.1:7342');
			}
		case 0:
			return $elm$core$Platform$Cmd$none;
		case 1:
			return $elm$core$Platform$Cmd$none;
		case 2:
			return $elm$core$Platform$Cmd$none;
		case 3:
			return $elm$core$Platform$Cmd$none;
		case 4:
			return $elm$core$Platform$Cmd$none;
		case 5:
			return $elm$core$Platform$Cmd$none;
		case 7:
			return $elm$core$Platform$Cmd$none;
		case 8:
			return $elm$core$Platform$Cmd$none;
		case 9:
			return $elm$core$Platform$Cmd$none;
		case 10:
			return $elm$core$Platform$Cmd$none;
		case 11:
			return $elm$core$Platform$Cmd$none;
		case 12:
			return $elm$core$Platform$Cmd$none;
		case 13:
			return $elm$core$Platform$Cmd$none;
		case 14:
			return $elm$core$Platform$Cmd$none;
		case 15:
			return $elm$core$Platform$Cmd$none;
		case 16:
			return $elm$core$Platform$Cmd$none;
		case 17:
			return $elm$core$Platform$Cmd$none;
		default:
			return $elm$core$Platform$Cmd$none;
	}
};
var $author$project$Protocol$outgoingLine = function (_v0) {
	var l = _v0.b;
	return l;
};
var $author$project$Cache$keep = _Platform_outgoingPort(
	'keep',
	function ($) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'key',
					$elm$json$Json$Encode$string($.eg)),
					_Utils_Tuple2(
					'lines',
					$elm$json$Json$Encode$list($elm$json$Json$Encode$string)($.eo))
				]));
	});
var $author$project$Cache$recall = _Platform_outgoingPort('recall', $elm$json$Json$Encode$string);
var $author$project$Model$run = function (e) {
	switch (e.$) {
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			var key = e.a;
			return $elm$core$Maybe$Just(
				$author$project$Cache$recall(key));
		default:
			var key = e.a;
			var lines = e.b;
			return $elm$core$Maybe$Just(
				$author$project$Cache$keep(
					{eg: key, eo: lines}));
	}
};
var $author$project$Transport$send = _Platform_outgoingPort(
	'send',
	$elm$json$Json$Encode$list($elm$json$Json$Encode$string));
var $author$project$Model$Keep = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Model$Recall = function (a) {
	return {$: 1, a: a};
};
var $author$project$Model$Send = function (a) {
	return {$: 0, a: a};
};
var $author$project$Model$Unsendable = function (a) {
	return {$: 2, a: a};
};
var $elm$core$List$any = F2(
	function (isOkay, list) {
		any:
		while (true) {
			if (!list.b) {
				return false;
			} else {
				var x = list.a;
				var xs = list.b;
				if (isOkay(x)) {
					return true;
				} else {
					var $temp$isOkay = isOkay,
						$temp$list = xs;
					isOkay = $temp$isOkay;
					list = $temp$list;
					continue any;
				}
			}
		}
	});
var $elm$core$List$takeReverse = F3(
	function (n, list, kept) {
		takeReverse:
		while (true) {
			if (n <= 0) {
				return kept;
			} else {
				if (!list.b) {
					return kept;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs,
						$temp$kept = A2($elm$core$List$cons, x, kept);
					n = $temp$n;
					list = $temp$list;
					kept = $temp$kept;
					continue takeReverse;
				}
			}
		}
	});
var $elm$core$List$takeTailRec = F2(
	function (n, list) {
		return $elm$core$List$reverse(
			A3($elm$core$List$takeReverse, n, list, _List_Nil));
	});
var $elm$core$List$takeFast = F3(
	function (ctr, n, list) {
		if (n <= 0) {
			return _List_Nil;
		} else {
			var _v0 = _Utils_Tuple2(n, list);
			_v0$1:
			while (true) {
				_v0$5:
				while (true) {
					if (!_v0.b.b) {
						return list;
					} else {
						if (_v0.b.b.b) {
							switch (_v0.a) {
								case 1:
									break _v0$1;
								case 2:
									var _v2 = _v0.b;
									var x = _v2.a;
									var _v3 = _v2.b;
									var y = _v3.a;
									return _List_fromArray(
										[x, y]);
								case 3:
									if (_v0.b.b.b.b) {
										var _v4 = _v0.b;
										var x = _v4.a;
										var _v5 = _v4.b;
										var y = _v5.a;
										var _v6 = _v5.b;
										var z = _v6.a;
										return _List_fromArray(
											[x, y, z]);
									} else {
										break _v0$5;
									}
								default:
									if (_v0.b.b.b.b && _v0.b.b.b.b.b) {
										var _v7 = _v0.b;
										var x = _v7.a;
										var _v8 = _v7.b;
										var y = _v8.a;
										var _v9 = _v8.b;
										var z = _v9.a;
										var _v10 = _v9.b;
										var w = _v10.a;
										var tl = _v10.b;
										return (ctr > 1000) ? A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A2($elm$core$List$takeTailRec, n - 4, tl))))) : A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A3($elm$core$List$takeFast, ctr + 1, n - 4, tl)))));
									} else {
										break _v0$5;
									}
							}
						} else {
							if (_v0.a === 1) {
								break _v0$1;
							} else {
								break _v0$5;
							}
						}
					}
				}
				return list;
			}
			var _v1 = _v0.b;
			var x = _v1.a;
			return _List_fromArray(
				[x]);
		}
	});
var $elm$core$List$take = F2(
	function (n, list) {
		return A3($elm$core$List$takeFast, 0, n, list);
	});
var $author$project$Model$evict = function (all) {
	var isUnread = function (k) {
		var _v1 = k.a7;
		switch (_v1.$) {
			case 1:
				return true;
			case 2:
				return true;
			case 3:
				return true;
			case 4:
				return true;
			case 5:
				return true;
			case 6:
				return false;
			case 7:
				return false;
			case 8:
				return false;
			case 9:
				return false;
			case 10:
				return false;
			default:
				return false;
		}
	};
	var less = function (ks) {
		if (ks.b) {
			var k = ks.a;
			var rest = ks.b;
			return isUnread(k) ? rest : A2(
				$elm$core$List$cons,
				k,
				less(rest));
		} else {
			return _List_Nil;
		}
	};
	return A2($elm$core$List$any, isUnread, all) ? $elm$core$List$reverse(
		less(
			$elm$core$List$reverse(all))) : A2(
		$elm$core$List$take,
		$elm$core$List$length(all) - 1,
		all);
};
var $elm$core$List$filter = F2(
	function (isGood, list) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, xs) {
					return isGood(x) ? A2($elm$core$List$cons, x, xs) : xs;
				}),
			_List_Nil,
			list);
	});
var $elm$core$Basics$neq = _Utils_notEqual;
var $author$project$Model$noticesKept = 16;
var $elm$core$List$sum = function (numbers) {
	return A3($elm$core$List$foldl, $elm$core$Basics$add, 0, numbers);
};
var $author$project$Model$keep = F2(
	function (n, m) {
		var times = $elm$core$List$sum(
			A2(
				$elm$core$List$map,
				function ($) {
					return $.dJ;
				},
				A2(
					$elm$core$List$filter,
					function (k) {
						return _Utils_eq(k.a7, n);
					},
					m.P)));
		var all = A2(
			$elm$core$List$cons,
			{a7: n, dJ: times + 1},
			A2(
				$elm$core$List$filter,
				function (k) {
					return !_Utils_eq(k.a7, n);
				},
				m.P));
		return (_Utils_cmp(
			$elm$core$List$length(all),
			$author$project$Model$noticesKept) > 0) ? _Utils_update(
			m,
			{
				P: $author$project$Model$evict(all),
				aw: m.aw + 1
			}) : _Utils_update(
			m,
			{P: all});
	});
var $author$project$Protocol$Outgoing = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Protocol$InCc = function (a) {
	return {$: 0, a: a};
};
var $author$project$Protocol$InCc14 = function (a) {
	return {$: 1, a: a};
};
var $author$project$Protocol$InNrpn = function (a) {
	return {$: 2, a: a};
};
var $author$project$Protocol$InPress = {$: 3};
var $author$project$Protocol$addInput = function (input) {
	switch (input.$) {
		case 0:
			var n = input.a;
			return $author$project$Protocol$InCc(n);
		case 1:
			var m = input.a;
			return $author$project$Protocol$InCc14(m);
		case 2:
			var n = input.a;
			return $author$project$Protocol$InNrpn(n);
		default:
			return $author$project$Protocol$InPress;
	}
};
var $author$project$Protocol$inputText = function (input) {
	switch (input.$) {
		case 0:
			var n = input.a;
			return 'CC' + $elm$core$String$fromInt(n);
		case 1:
			var n = input.a;
			return 'CC14:' + $elm$core$String$fromInt(n);
		case 2:
			var n = input.a;
			return 'NRPN:' + $elm$core$String$fromInt(n);
		case 3:
			return 'PRESS';
		default:
			return 'SYSEX';
	}
};
var $author$project$Protocol$kindToken = function (k) {
	switch (k) {
		case 0:
			return 'JUMP';
		case 1:
			return 'PICKUP';
		case 2:
			return 'SCALE';
		case 3:
			return 'TWOS-COMP';
		case 4:
			return 'OFFSET';
		case 5:
			return 'SIGNED';
		case 6:
			return 'SIGNED-2';
		case 7:
			return 'INC-DEC';
		case 8:
			return 'MOMENTARY';
		default:
			return 'TOGGLE';
	}
};
var $elm$core$String$replace = F3(
	function (before, after, string) {
		return A2(
			$elm$core$String$join,
			after,
			A2($elm$core$String$split, before, string));
	});
var $author$project$Protocol$namedOnWire = A2($elm$core$String$replace, ' ', '_');
var $author$project$Protocol$onOffText = function (o) {
	if (!o) {
		return 'on';
	} else {
		return 'off';
	}
};
var $author$project$Protocol$rowText = function (r) {
	if (!r.$) {
		var i = r.a;
		return 'S' + $elm$core$String$fromInt(i);
	} else {
		var i = r.a;
		return 'M' + $elm$core$String$fromInt(i);
	}
};
var $author$project$Protocol$settingText = function (setting) {
	switch (setting.$) {
		case 0:
			var n = setting.a;
			return 'control ' + $elm$core$String$fromInt(n);
		case 1:
			var n = setting.a;
			return 'min ' + $elm$core$String$fromInt(n);
		case 2:
			var n = setting.a;
			return 'max ' + $elm$core$String$fromInt(n);
		case 3:
			var k = setting.a;
			return 'input ' + $author$project$Protocol$kindToken(k);
		default:
			var e = setting.a;
			return 'echo ' + $author$project$Protocol$onOffText(e);
	}
};
var $author$project$Addr$key = function (_v0) {
	var a = _v0;
	return a;
};
var $author$project$Addr$Addr = $elm$core$Basics$identity;
var $elm$core$String$endsWith = _String_endsWith;
var $author$project$Addr$plain = function (c) {
	return ($elm$core$Char$toCode(c) > 32) && (($elm$core$Char$toCode(c) !== 127) && (c !== '\"'));
};
var $author$project$Addr$fromWire = function (s) {
	return (A2($elm$core$String$contains, '.', s) && ((!A2($elm$core$String$startsWith, '.', s)) && ((!A2($elm$core$String$endsWith, '.', s)) && A2($elm$core$String$all, $author$project$Addr$plain, s)))) ? $elm$core$Maybe$Just(s) : $elm$core$Maybe$Nothing;
};
var $author$project$Addr$onWire = function (_v0) {
	var a = _v0;
	return !_Utils_eq(
		$author$project$Addr$fromWire(a),
		$elm$core$Maybe$Nothing);
};
var $author$project$Protocol$wire = function (a) {
	return $author$project$Addr$onWire(a) ? $elm$core$Maybe$Just(
		$author$project$Addr$key(a)) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$encodeMap = function (c) {
	switch (c.$) {
		case 0:
			var _v1 = c.a;
			var input = _v1.a;
			var kind = _v1.b;
			var a = c.b;
			var span = c.c;
			return A2(
				$elm$core$Maybe$map,
				function (k) {
					return A2(
						$elm$core$String$join,
						' ',
						_Utils_ap(
							_List_fromArray(
								[
									'ed map add',
									$author$project$Protocol$inputText(
									$author$project$Protocol$addInput(input)),
									$author$project$Protocol$kindToken(kind),
									k
								]),
							function () {
								if (!span.$) {
									var _v3 = span.a;
									var lo = _v3.a;
									var hi = _v3.b;
									return _List_fromArray(
										[
											$elm$core$String$fromInt(lo),
											$elm$core$String$fromInt(hi)
										]);
								} else {
									return _List_Nil;
								}
							}()));
				},
				$author$project$Protocol$wire(a));
		case 1:
			var r = c.a;
			var setting = c.b;
			return $elm$core$Maybe$Just(
				A2(
					$elm$core$String$join,
					' ',
					_List_fromArray(
						[
							'ed map set',
							$author$project$Protocol$rowText(r),
							$author$project$Protocol$settingText(setting)
						])));
		case 2:
			var r = c.a;
			var input = c.b;
			var a = c.c;
			return A2(
				$elm$core$Maybe$map,
				function (k) {
					return A2(
						$elm$core$String$join,
						' ',
						_List_fromArray(
							[
								'ed map rm',
								$author$project$Protocol$rowText(r),
								$author$project$Protocol$inputText(input),
								k
							]));
				},
				function () {
					if (!a.$) {
						var x = a.a;
						return $author$project$Protocol$wire(x);
					} else {
						return $elm$core$Maybe$Just('-');
					}
				}());
		case 3:
			if (!c.a.$) {
				var n = c.a.a;
				return $elm$core$Maybe$Just(
					'ed map pick ' + $author$project$Protocol$namedOnWire(n));
			} else {
				var _v5 = c.a;
				return $elm$core$Maybe$Just('ed map pick none');
			}
		case 4:
			var k = c.a;
			return $elm$core$Maybe$Just(
				'ed map keep ' + $author$project$Protocol$onOffText(k));
		case 5:
			if (!c.a.$) {
				var n = c.a.a;
				return $elm$core$Maybe$Just(
					'ed map save ' + $author$project$Protocol$namedOnWire(n));
			} else {
				var _v6 = c.a;
				return $elm$core$Maybe$Just('ed map save');
			}
		case 6:
			var n = c.a;
			return $elm$core$Maybe$Just(
				'ed map rename ' + $author$project$Protocol$namedOnWire(n));
		case 7:
			return $elm$core$Maybe$Just('ed maps');
		case 8:
			var a = c.a;
			return A2(
				$elm$core$Maybe$map,
				function (k) {
					return 'ed learn ' + k;
				},
				$author$project$Protocol$wire(a));
		default:
			return $elm$core$Maybe$Just('ed learn off');
	}
};
var $author$project$Protocol$noteToInt = function (_v0) {
	var n = _v0;
	return n;
};
var $author$project$Protocol$poolNotes = function (_v0) {
	var first = _v0.a;
	var rest = _v0.b;
	return A2($elm$core$List$cons, first, rest);
};
var $author$project$Protocol$encodeOrbit = function (c) {
	var ints = F2(
		function (head, ns) {
			return A2(
				$elm$core$String$join,
				' ',
				A2(
					$elm$core$List$cons,
					head,
					A2($elm$core$List$map, $elm$core$String$fromInt, ns)));
		});
	switch (c.$) {
		case 0:
			return 'ed orbit play';
		case 1:
			return 'ed orbit stop';
		case 2:
			var n = c.a;
			return A2(
				ints,
				'ed scene queue',
				_List_fromArray(
					[n]));
		case 3:
			if (!c.b.$) {
				var n = c.a;
				var _v1 = c.b;
				return A2(
					ints,
					'ed scene save',
					_List_fromArray(
						[n]));
			} else {
				var n = c.a;
				var r = c.b.a;
				return A2(
					ints,
					'ed scene save',
					_List_fromArray(
						[n])) + (' over ' + $elm$core$String$fromInt(r));
			}
		case 4:
			var n = c.a;
			var r = c.b;
			return A2(
				ints,
				'ed scene clear',
				_List_fromArray(
					[n, r]));
		case 5:
			var n = c.a;
			var r = c.b;
			return A2(
				ints,
				'ed scene reload',
				_List_fromArray(
					[n, r]));
		case 6:
			var _v2 = c.a;
			var _v3 = _v2.a;
			var a = _v3.a;
			var ra = _v3.b;
			var _v4 = _v2.b;
			var b = _v4.a;
			var rb = _v4.b;
			return A2(
				ints,
				'ed scene move',
				_List_fromArray(
					[a, b, ra, rb]));
		case 7:
			var sg = c.a;
			var d = c.b;
			return A2(
				ints,
				'ed chord',
				_List_fromArray(
					[sg, d]));
		case 8:
			var m = c.a;
			return A2(
				ints,
				'ed scale',
				_List_fromArray(
					[m]));
		case 9:
			var r = c.a;
			var i = c.b;
			var n = c.c;
			return A2(
				ints,
				'ed step',
				_List_fromArray(
					[r, i, n]));
		default:
			var r = c.a;
			var pool = c.b;
			return A2(
				ints,
				'ed pool',
				A2(
					$elm$core$List$cons,
					r,
					A2(
						$elm$core$List$map,
						$author$project$Protocol$noteToInt,
						$author$project$Protocol$poolNotes(pool))));
	}
};
var $author$project$Unit$genToInt = function (_v0) {
	var n = _v0;
	return n;
};
var $elm$core$String$fromFloat = _String_fromNumber;
var $elm$core$Basics$isInfinite = _Basics_isInfinite;
var $elm$core$Basics$isNaN = _Basics_isNaN;
var $author$project$Protocol$decimal = function (n) {
	var t = $elm$core$String$fromFloat(n);
	return ($elm$core$Basics$isNaN(n) || ($elm$core$Basics$isInfinite(n) || A2($elm$core$String$contains, 'e', t))) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(t);
};
var $author$project$Protocol$word = function (w) {
	return ((w !== '') && A2(
		$elm$core$String$all,
		function (ch) {
			return ($elm$core$Char$toCode(ch) > 32) && ($elm$core$Char$toCode(ch) !== 127);
		},
		w)) ? $elm$core$Maybe$Just(w) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$setValue = function (v) {
	switch (v.$) {
		case 0:
			var n = v.a;
			return $author$project$Protocol$decimal(n);
		case 1:
			var n = v.a;
			return $author$project$Protocol$word(n);
		default:
			var i = v.a;
			return $elm$core$Maybe$Just(
				'#' + $elm$core$String$fromInt(i));
	}
};
var $author$project$Protocol$encode = function (c) {
	switch (c.$) {
		case 0:
			return $elm$core$Maybe$Just('ed hello');
		case 1:
			var s = c.a;
			return $elm$core$Maybe$Just(
				'ed schema ' + $author$project$Protocol$schemaToken(s));
		case 2:
			var s = c.a;
			var page = c.b;
			return $elm$core$Maybe$Just(
				'ed describe ' + ($author$project$Protocol$schemaToken(s) + (' ' + $elm$core$String$fromInt(page))));
		case 3:
			var a = c.a;
			return A2(
				$elm$core$Maybe$map,
				function (k) {
					return 'ed get ' + k;
				},
				$author$project$Protocol$wire(a));
		case 4:
			var a = c.a;
			var v = c.b;
			return A2(
				$elm$core$Maybe$andThen,
				function (k) {
					return A2(
						$elm$core$Maybe$map,
						function (x) {
							return 'ed set ' + (k + (' ' + x));
						},
						$author$project$Protocol$setValue(v));
				},
				$author$project$Protocol$wire(a));
		case 5:
			var held = c.a;
			return $elm$core$Maybe$Just(
				'ed since ' + $elm$core$String$fromInt(
					A2(
						$elm$core$Maybe$withDefault,
						0,
						A2($elm$core$Maybe$map, $author$project$Unit$genToInt, held))));
		case 6:
			var p = c.a;
			return $elm$core$Maybe$Just(
				'ed part ' + $elm$core$String$fromInt(
					$author$project$Unit$partNumber(p)));
		case 7:
			var name = c.a;
			var to = c.b;
			return $elm$core$Maybe$Just(
				'ed route ' + (name + (' ' + function () {
					if (!to.$) {
						var n = to.a;
						return $elm$core$String$fromInt(n);
					} else {
						return 'off';
					}
				}())));
		case 8:
			return $elm$core$Maybe$Just('ed projects');
		case 9:
			return $elm$core$Maybe$Just('status');
		case 10:
			return $elm$core$Maybe$Just('ed project save');
		case 11:
			var n = c.a;
			return $elm$core$Maybe$Just(
				'ed project saveas ' + $author$project$Protocol$namedOnWire(n));
		case 12:
			var id = c.a;
			var g = c.b;
			var over = c.c;
			return $elm$core$Maybe$Just(
				'ed project load ' + ($elm$core$String$fromInt(id) + (' ' + ($elm$core$String$fromInt(g) + function () {
					if (!over) {
						return '';
					} else {
						return ' discard';
					}
				}()))));
		case 13:
			var mc = c.a;
			return $author$project$Protocol$encodeMap(mc);
		default:
			var oc = c.a;
			return $elm$core$Maybe$Just(
				$author$project$Protocol$encodeOrbit(oc));
	}
};
var $author$project$Protocol$outgoing = function (c) {
	return A2(
		$elm$core$Maybe$map,
		$author$project$Protocol$Outgoing(c),
		$author$project$Protocol$encode(c));
};
var $author$project$Model$effectsOf = F2(
	function (wishes, m) {
		return A3(
			$elm$core$List$foldl,
			F2(
				function (w, _v0) {
					var acc = _v0.a;
					var es = _v0.b;
					switch (w.$) {
						case 0:
							var c = w.a;
							var _v2 = $author$project$Protocol$outgoing(c);
							if (!_v2.$) {
								var o = _v2.a;
								return _Utils_Tuple2(
									acc,
									_Utils_ap(
										es,
										_List_fromArray(
											[
												$author$project$Model$Send(o)
											])));
							} else {
								return _Utils_Tuple2(
									A2(
										$author$project$Model$keep,
										$author$project$Model$Unsendable(c),
										acc),
									es);
							}
						case 1:
							var k = w.a;
							return _Utils_Tuple2(
								acc,
								_Utils_ap(
									es,
									_List_fromArray(
										[
											$author$project$Model$Recall(k)
										])));
						default:
							var k = w.a;
							var ls = w.b;
							return _Utils_Tuple2(
								acc,
								_Utils_ap(
									es,
									_List_fromArray(
										[
											A2($author$project$Model$Keep, k, ls)
										])));
					}
				}),
			_Utils_Tuple2(m, _List_Nil),
			wishes);
	});
var $author$project$Model$LeftPart = function (a) {
	return {$: 9, a: a};
};
var $author$project$Model$NotSent = function (a) {
	return {$: 8, a: a};
};
var $author$project$Flow$RouteOf = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Model$Say = function (a) {
	return {$: 0, a: a};
};
var $author$project$Protocol$Set = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Flow$SetTo = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Protocol$cellKey = function (_v0) {
	var c = _v0;
	return c;
};
var $author$project$Model$handKey = function (e) {
	if (!e.$) {
		var a = e.a;
		return $author$project$Addr$key(a);
	} else {
		var c = e.a;
		return 'route ' + $author$project$Protocol$cellKey(c);
	}
};
var $author$project$Model$holdHand = F2(
	function (e, m) {
		return _Utils_update(
			m,
			{
				ag: A3(
					$elm$core$Dict$insert,
					$author$project$Model$handKey(e),
					_Utils_Tuple2(m.ez, e),
					m.ag)
			});
	});
var $author$project$Schema$param = F2(
	function (a, _v0) {
		var s = _v0;
		return A2(
			$elm$core$Dict$get,
			$author$project$Addr$key(a),
			s.fS);
	});
var $author$project$Model$isMixer = F2(
	function (a, m) {
		return !_Utils_eq(
			A2($author$project$Schema$param, a, m.az),
			$elm$core$Maybe$Nothing);
	});
var $author$project$Model$isOrbit = F2(
	function (a, m) {
		return !_Utils_eq(
			A2($author$project$Schema$param, a, m.bK),
			$elm$core$Maybe$Nothing);
	});
var $author$project$Model$isSettings = F2(
	function (a, m) {
		return !_Utils_eq(
			A2($author$project$Schema$param, a, m.bU),
			$elm$core$Maybe$Nothing);
	});
var $author$project$Model$isDescribed = F2(
	function (a, m) {
		return (!_Utils_eq(
			A2($author$project$Schema$param, a, m.m),
			$elm$core$Maybe$Nothing)) || (A2($author$project$Model$isMixer, a, m) || (A2($author$project$Model$isSettings, a, m) || A2($author$project$Model$isOrbit, a, m)));
	});
var $elm$core$Tuple$mapBoth = F3(
	function (funcA, funcB, _v0) {
		var x = _v0.a;
		var y = _v0.b;
		return _Utils_Tuple2(
			funcA(x),
			funcB(y));
	});
var $elm$core$List$singleton = function (value) {
	return _List_fromArray(
		[value]);
};
var $author$project$Model$maybeList = A2(
	$elm$core$Basics$composeR,
	$elm$core$Maybe$map($elm$core$List$singleton),
	$elm$core$Maybe$withDefault(_List_Nil));
var $author$project$Model$halted = function (m) {
	var _v0 = m.b;
	switch (_v0.$) {
		case 5:
			return true;
		case 0:
			return false;
		case 1:
			return false;
		case 2:
			return false;
		case 3:
			return false;
		default:
			return false;
	}
};
var $author$project$Model$takesEdits = function (m) {
	return _Utils_eq(m.b, $author$project$Model$Following) && ((!_Utils_eq(m.o, $elm$core$Maybe$Nothing)) && _Utils_eq(m.o, m.aJ));
};
var $author$project$Model$readingPage = function (m) {
	return _Utils_eq(
		m.f_,
		$elm$core$Maybe$Just(0)) && ((!$author$project$Model$halted(m)) && (!($author$project$Model$takesEdits(m) && (!$author$project$Model$unchecked(m)))));
};
var $author$project$Flow$Mentioned = 2;
var $author$project$Protocol$SetRoute = F2(
	function (a, b) {
		return {$: 7, a: a, b: b};
	});
var $author$project$Flow$command = function (e) {
	if (!e.$) {
		var a = e.a;
		var v = e.b;
		return A2($author$project$Protocol$Set, a, v);
	} else {
		var c = e.a;
		var to = e.b;
		return A2($author$project$Protocol$SetRoute, c, to);
	}
};
var $author$project$Flow$keyOf = function (e) {
	if (!e.$) {
		var a = e.a;
		return $author$project$Addr$key(a);
	} else {
		var c = e.a;
		return 'route ' + $author$project$Protocol$cellKey(c);
	}
};
var $elm$core$Dict$getMin = function (dict) {
	getMin:
	while (true) {
		if ((dict.$ === -1) && (dict.d.$ === -1)) {
			var left = dict.d;
			var $temp$dict = left;
			dict = $temp$dict;
			continue getMin;
		} else {
			return dict;
		}
	}
};
var $elm$core$Dict$moveRedLeft = function (dict) {
	if (((dict.$ === -1) && (dict.d.$ === -1)) && (dict.e.$ === -1)) {
		if ((dict.e.d.$ === -1) && (!dict.e.d.a)) {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v1 = dict.d;
			var lClr = _v1.a;
			var lK = _v1.b;
			var lV = _v1.c;
			var lLeft = _v1.d;
			var lRight = _v1.e;
			var _v2 = dict.e;
			var rClr = _v2.a;
			var rK = _v2.b;
			var rV = _v2.c;
			var rLeft = _v2.d;
			var _v3 = rLeft.a;
			var rlK = rLeft.b;
			var rlV = rLeft.c;
			var rlL = rLeft.d;
			var rlR = rLeft.e;
			var rRight = _v2.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				0,
				rlK,
				rlV,
				A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					rlL),
				A5($elm$core$Dict$RBNode_elm_builtin, 1, rK, rV, rlR, rRight));
		} else {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v4 = dict.d;
			var lClr = _v4.a;
			var lK = _v4.b;
			var lV = _v4.c;
			var lLeft = _v4.d;
			var lRight = _v4.e;
			var _v5 = dict.e;
			var rClr = _v5.a;
			var rK = _v5.b;
			var rV = _v5.c;
			var rLeft = _v5.d;
			var rRight = _v5.e;
			if (clr === 1) {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			}
		}
	} else {
		return dict;
	}
};
var $elm$core$Dict$moveRedRight = function (dict) {
	if (((dict.$ === -1) && (dict.d.$ === -1)) && (dict.e.$ === -1)) {
		if ((dict.d.d.$ === -1) && (!dict.d.d.a)) {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v1 = dict.d;
			var lClr = _v1.a;
			var lK = _v1.b;
			var lV = _v1.c;
			var _v2 = _v1.d;
			var _v3 = _v2.a;
			var llK = _v2.b;
			var llV = _v2.c;
			var llLeft = _v2.d;
			var llRight = _v2.e;
			var lRight = _v1.e;
			var _v4 = dict.e;
			var rClr = _v4.a;
			var rK = _v4.b;
			var rV = _v4.c;
			var rLeft = _v4.d;
			var rRight = _v4.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				0,
				lK,
				lV,
				A5($elm$core$Dict$RBNode_elm_builtin, 1, llK, llV, llLeft, llRight),
				A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					lRight,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight)));
		} else {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v5 = dict.d;
			var lClr = _v5.a;
			var lK = _v5.b;
			var lV = _v5.c;
			var lLeft = _v5.d;
			var lRight = _v5.e;
			var _v6 = dict.e;
			var rClr = _v6.a;
			var rK = _v6.b;
			var rV = _v6.c;
			var rLeft = _v6.d;
			var rRight = _v6.e;
			if (clr === 1) {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			}
		}
	} else {
		return dict;
	}
};
var $elm$core$Dict$removeHelpPrepEQGT = F7(
	function (targetKey, dict, color, key, value, left, right) {
		if ((left.$ === -1) && (!left.a)) {
			var _v1 = left.a;
			var lK = left.b;
			var lV = left.c;
			var lLeft = left.d;
			var lRight = left.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				lK,
				lV,
				lLeft,
				A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, lRight, right));
		} else {
			_v2$2:
			while (true) {
				if ((right.$ === -1) && (right.a === 1)) {
					if (right.d.$ === -1) {
						if (right.d.a === 1) {
							var _v3 = right.a;
							var _v4 = right.d;
							var _v5 = _v4.a;
							return $elm$core$Dict$moveRedRight(dict);
						} else {
							break _v2$2;
						}
					} else {
						var _v6 = right.a;
						var _v7 = right.d;
						return $elm$core$Dict$moveRedRight(dict);
					}
				} else {
					break _v2$2;
				}
			}
			return dict;
		}
	});
var $elm$core$Dict$removeMin = function (dict) {
	if ((dict.$ === -1) && (dict.d.$ === -1)) {
		var color = dict.a;
		var key = dict.b;
		var value = dict.c;
		var left = dict.d;
		var lColor = left.a;
		var lLeft = left.d;
		var right = dict.e;
		if (lColor === 1) {
			if ((lLeft.$ === -1) && (!lLeft.a)) {
				var _v3 = lLeft.a;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					key,
					value,
					$elm$core$Dict$removeMin(left),
					right);
			} else {
				var _v4 = $elm$core$Dict$moveRedLeft(dict);
				if (_v4.$ === -1) {
					var nColor = _v4.a;
					var nKey = _v4.b;
					var nValue = _v4.c;
					var nLeft = _v4.d;
					var nRight = _v4.e;
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						$elm$core$Dict$removeMin(nLeft),
						nRight);
				} else {
					return $elm$core$Dict$RBEmpty_elm_builtin;
				}
			}
		} else {
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				key,
				value,
				$elm$core$Dict$removeMin(left),
				right);
		}
	} else {
		return $elm$core$Dict$RBEmpty_elm_builtin;
	}
};
var $elm$core$Dict$removeHelp = F2(
	function (targetKey, dict) {
		if (dict.$ === -2) {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		} else {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			if (_Utils_cmp(targetKey, key) < 0) {
				if ((left.$ === -1) && (left.a === 1)) {
					var _v4 = left.a;
					var lLeft = left.d;
					if ((lLeft.$ === -1) && (!lLeft.a)) {
						var _v6 = lLeft.a;
						return A5(
							$elm$core$Dict$RBNode_elm_builtin,
							color,
							key,
							value,
							A2($elm$core$Dict$removeHelp, targetKey, left),
							right);
					} else {
						var _v7 = $elm$core$Dict$moveRedLeft(dict);
						if (_v7.$ === -1) {
							var nColor = _v7.a;
							var nKey = _v7.b;
							var nValue = _v7.c;
							var nLeft = _v7.d;
							var nRight = _v7.e;
							return A5(
								$elm$core$Dict$balance,
								nColor,
								nKey,
								nValue,
								A2($elm$core$Dict$removeHelp, targetKey, nLeft),
								nRight);
						} else {
							return $elm$core$Dict$RBEmpty_elm_builtin;
						}
					}
				} else {
					return A5(
						$elm$core$Dict$RBNode_elm_builtin,
						color,
						key,
						value,
						A2($elm$core$Dict$removeHelp, targetKey, left),
						right);
				}
			} else {
				return A2(
					$elm$core$Dict$removeHelpEQGT,
					targetKey,
					A7($elm$core$Dict$removeHelpPrepEQGT, targetKey, dict, color, key, value, left, right));
			}
		}
	});
var $elm$core$Dict$removeHelpEQGT = F2(
	function (targetKey, dict) {
		if (dict.$ === -1) {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			if (_Utils_eq(targetKey, key)) {
				var _v1 = $elm$core$Dict$getMin(right);
				if (_v1.$ === -1) {
					var minKey = _v1.b;
					var minValue = _v1.c;
					return A5(
						$elm$core$Dict$balance,
						color,
						minKey,
						minValue,
						left,
						$elm$core$Dict$removeMin(right));
				} else {
					return $elm$core$Dict$RBEmpty_elm_builtin;
				}
			} else {
				return A5(
					$elm$core$Dict$balance,
					color,
					key,
					value,
					left,
					A2($elm$core$Dict$removeHelp, targetKey, right));
			}
		} else {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		}
	});
var $elm$core$Dict$remove = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$removeHelp, key, dict);
		if ((_v0.$ === -1) && (!_v0.a)) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, 1, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $author$project$Flow$sent = F2(
	function (now, e) {
		return {K: now, g: e, bT: false};
	});
var $author$project$Flow$wait = F2(
	function (e, f) {
		var at = A2(
			$elm$core$Maybe$withDefault,
			f.cD,
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$first,
				A2(
					$elm$core$Dict$get,
					$author$project$Flow$keyOf(e),
					f.k)));
		return _Utils_update(
			f,
			{
				k: A3(
					$elm$core$Dict$insert,
					$author$project$Flow$keyOf(e),
					_Utils_Tuple2(at, e),
					f.k),
				cD: f.cD + 1
			});
	});
var $author$project$Flow$want = F3(
	function (now, e, _v0) {
		var f = _v0;
		var _v1 = f.w;
		if (_v1.$ === 1) {
			return (_Utils_eq(
				A2(
					$elm$core$Maybe$map,
					function (was) {
						return _Utils_eq(was.g, e) && (was.aF !== 2);
					},
					A2(
						$elm$core$Dict$get,
						$author$project$Flow$keyOf(e),
						f.i)),
				$elm$core$Maybe$Just(true)) && (!A2(
				$elm$core$Dict$member,
				$author$project$Flow$keyOf(e),
				f.k))) ? _Utils_Tuple2(f, $elm$core$Maybe$Nothing) : (_Utils_eq(f.bh, $elm$core$Maybe$Nothing) ? _Utils_Tuple2(
				_Utils_update(
					f,
					{
						i: A2(
							$elm$core$Dict$remove,
							$author$project$Flow$keyOf(e),
							f.i),
						w: $elm$core$Maybe$Just(
							A2($author$project$Flow$sent, now, e))
					}),
				$elm$core$Maybe$Just(
					$author$project$Flow$command(e))) : _Utils_Tuple2(
				A2($author$project$Flow$wait, e, f),
				$elm$core$Maybe$Nothing));
		} else {
			var s = _v1.a;
			return _Utils_eq(s.g, e) ? _Utils_Tuple2(
				_Utils_update(
					f,
					{
						k: A2(
							$elm$core$Dict$remove,
							$author$project$Flow$keyOf(e),
							f.k)
					}),
				$elm$core$Maybe$Nothing) : _Utils_Tuple2(
				A2($author$project$Flow$wait, e, f),
				$elm$core$Maybe$Nothing);
		}
	});
var $author$project$Model$edit = F3(
	function (a, v, m) {
		if ($author$project$Model$readingPage(m)) {
			return _Utils_Tuple2(
				A2(
					$author$project$Model$holdHand,
					A2($author$project$Flow$SetTo, a, v),
					m),
				_List_Nil);
		} else {
			if ($author$project$Model$takesEdits(m) && A2($author$project$Model$isDescribed, a, m)) {
				var _v0 = $author$project$Protocol$outgoing(
					A2($author$project$Protocol$Set, a, v));
				if (!_v0.$) {
					return A3(
						$elm$core$Tuple$mapBoth,
						function (flow) {
							return _Utils_update(
								m,
								{c: flow});
						},
						$author$project$Model$maybeList,
						A3(
							$author$project$Flow$want,
							m.t,
							A2($author$project$Flow$SetTo, a, v),
							m.c));
				} else {
					return _Utils_Tuple2(
						A2(
							$author$project$Model$keep,
							$author$project$Model$Unsendable(
								A2($author$project$Protocol$Set, a, v)),
							m),
						_List_Nil);
				}
			} else {
				return _Utils_Tuple2(m, _List_Nil);
			}
		}
	});
var $author$project$Model$handName = function (e) {
	if (!e.$) {
		var a = e.a;
		return $author$project$Addr$key(a);
	} else {
		var c = e.a;
		return $author$project$Protocol$cellKey(c);
	}
};
var $elm$core$Dict$partition = F2(
	function (isGood, dict) {
		var add = F3(
			function (key, value, _v0) {
				var t1 = _v0.a;
				var t2 = _v0.b;
				return A2(isGood, key, value) ? _Utils_Tuple2(
					A3($elm$core$Dict$insert, key, value, t1),
					t2) : _Utils_Tuple2(
					t1,
					A3($elm$core$Dict$insert, key, value, t2));
			});
		return A3(
			$elm$core$Dict$foldl,
			add,
			_Utils_Tuple2($elm$core$Dict$empty, $elm$core$Dict$empty),
			dict);
	});
var $author$project$Model$handsGo = function (m00) {
	var _v0 = A2(
		$elm$core$Dict$partition,
		F2(
			function (_v1, _v2) {
				var p = _v2.a;
				return !_Utils_eq(p, m00.ez);
			}),
		m00.ag);
	var stale = _v0.a;
	var mine = _v0.b;
	var m0 = A3(
		$elm$core$Dict$foldl,
		F3(
			function (_v7, _v8, acc) {
				var e = _v8.b;
				return A2(
					$author$project$Model$keep,
					$author$project$Model$LeftPart(
						$author$project$Model$handName(e)),
					acc);
			}),
		_Utils_update(
			m00,
			{ag: mine}),
		stale);
	return ($elm$core$Dict$isEmpty(m0.ag) || ($author$project$Model$readingPage(m0) || (!$author$project$Model$takesEdits(m0)))) ? _Utils_Tuple2(m0, _List_Nil) : A3(
		$elm$core$Dict$foldl,
		F3(
			function (_v3, _v4, _v5) {
				var e = _v4.b;
				var m = _v5.a;
				var out = _v5.b;
				if (!e.$) {
					var a = e.a;
					var v = e.b;
					return A2($author$project$Model$isDescribed, a, m) ? A2(
						$elm$core$Tuple$mapSecond,
						function (cs) {
							return _Utils_ap(
								out,
								A2($elm$core$List$map, $author$project$Model$Say, cs));
						},
						A3($author$project$Model$edit, a, v, m)) : _Utils_Tuple2(
						A2(
							$author$project$Model$keep,
							$author$project$Model$NotSent(a),
							m),
						out);
				} else {
					var c = e.a;
					var to = e.b;
					return A3(
						$elm$core$Tuple$mapBoth,
						function (flow) {
							return _Utils_update(
								m,
								{c: flow});
						},
						function (c1) {
							return _Utils_ap(
								out,
								A2(
									$elm$core$List$map,
									$author$project$Model$Say,
									$author$project$Model$maybeList(c1)));
						},
						A3(
							$author$project$Flow$want,
							m.t,
							A2($author$project$Flow$RouteOf, c, to),
							m.c));
				}
			}),
		_Utils_Tuple2(
			_Utils_update(
				m0,
				{ag: $elm$core$Dict$empty}),
			_List_Nil),
		m0.ag);
};
var $author$project$Flow$Awaiting = 0;
var $elm$core$Tuple$second = function (_v0) {
	var y = _v0.b;
	return y;
};
var $elm$core$List$sortBy = _List_sortBy;
var $author$project$Flow$next = F2(
	function (now, _v0) {
		var f = _v0;
		var _v1 = A2(
			$elm$core$List$map,
			$elm$core$Tuple$mapSecond($elm$core$Tuple$second),
			A2(
				$elm$core$List$sortBy,
				A2($elm$core$Basics$composeR, $elm$core$Tuple$second, $elm$core$Tuple$first),
				$elm$core$Dict$toList(f.k)));
		if (_v1.b) {
			var _v2 = _v1.a;
			var k = _v2.a;
			var e = _v2.b;
			return _Utils_Tuple2(
				_Utils_update(
					f,
					{
						i: A2($elm$core$Dict$remove, k, f.i),
						k: A2($elm$core$Dict$remove, k, f.k),
						w: $elm$core$Maybe$Just(
							A2($author$project$Flow$sent, now, e))
					}),
				$elm$core$Maybe$Just(
					$author$project$Flow$command(e)));
		} else {
			return _Utils_Tuple2(
				_Utils_update(
					f,
					{w: $elm$core$Maybe$Nothing}),
				$elm$core$Maybe$Nothing);
		}
	});
var $author$project$Flow$acked = F2(
	function (now, _v0) {
		var f = _v0;
		var _v1 = f.w;
		if (_v1.$ === 1) {
			return _Utils_Tuple2(f, $elm$core$Maybe$Nothing);
		} else {
			var s = _v1.a;
			return A2(
				$author$project$Flow$next,
				now,
				_Utils_update(
					f,
					{
						bs: 0,
						i: A3(
							$elm$core$Dict$insert,
							$author$project$Flow$keyOf(s.g),
							{K: now, g: s.g, aF: 0},
							f.i),
						w: $elm$core$Maybe$Nothing
					}));
		}
	});
var $author$project$Flow$inFlight = function (_v0) {
	var f = _v0;
	return A2(
		$elm$core$Maybe$map,
		A2(
			$elm$core$Basics$composeR,
			function ($) {
				return $.g;
			},
			$author$project$Flow$command),
		f.w);
};
var $elm$core$List$member = F2(
	function (x, xs) {
		return A2(
			$elm$core$List$any,
			function (a) {
				return _Utils_eq(a, x);
			},
			xs);
	});
var $author$project$Protocol$outgoingCommand = function (_v0) {
	var c = _v0.a;
	return c;
};
var $author$project$Model$sentBy = function (e) {
	switch (e.$) {
		case 0:
			var o = e.a;
			return $elm$core$Maybe$Just(
				$author$project$Protocol$outgoingCommand(o));
		case 1:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Model$sending = F3(
	function (before, m, effects) {
		return _Utils_eq(before.b, $author$project$Model$Following) ? _Utils_Tuple2(
			_Utils_update(
				m,
				{
					e: _Utils_ap(
						m.e,
						A2($elm$core$List$filterMap, $author$project$Model$sentBy, effects))
				}),
			effects) : _Utils_Tuple2(m, effects);
	});
var $author$project$Model$released = function (_v0) {
	var m = _v0.a;
	var effects = _v0.b;
	if (!_Utils_eq(m.b, $author$project$Model$Following)) {
		return _Utils_Tuple2(
			_Utils_update(
				m,
				{c: $author$project$Flow$idle}),
			effects);
	} else {
		var _v1 = $author$project$Flow$inFlight(m.c);
		if (!_v1.$) {
			var c = _v1.a;
			if (A2($elm$core$List$member, c, m.e)) {
				return _Utils_Tuple2(m, effects);
			} else {
				var _v2 = A2($author$project$Flow$acked, m.t, m.c);
				var flow = _v2.a;
				var next = _v2.b;
				var _v3 = A2(
					$author$project$Model$effectsOf,
					A2(
						$elm$core$List$map,
						$author$project$Model$Say,
						$author$project$Model$maybeList(next)),
					_Utils_update(
						m,
						{c: flow}));
				var m1 = _v3.a;
				var more = _v3.b;
				return A2(
					$elm$core$Tuple$mapSecond,
					$elm$core$Basics$append(effects),
					A3($author$project$Model$sending, m1, m1, more));
			}
		} else {
			return _Utils_Tuple2(m, effects);
		}
	}
};
var $author$project$Model$Declined = function (a) {
	return {$: 10, a: a};
};
var $author$project$Protocol$Follow = function (a) {
	return {$: 6, a: a};
};
var $author$project$Protocol$Index = function (a) {
	return {$: 2, a: a};
};
var $author$project$Protocol$ListProjects = {$: 8};
var $author$project$Protocol$LoadProject = F3(
	function (a, b, c) {
		return {$: 12, a: a, b: b, c: c};
	});
var $author$project$Protocol$OrbitCmd = function (a) {
	return {$: 14, a: a};
};
var $author$project$Protocol$SaveProject = {$: 10};
var $author$project$Protocol$SaveProjectAs = function (a) {
	return {$: 11, a: a};
};
var $author$project$Model$Unsent = function (a) {
	return {$: 3, a: a};
};
var $author$project$Model$AskingVersion = function (a) {
	return {$: 0, a: a};
};
var $author$project$Model$BadSchema = F2(
	function (a, b) {
		return {$: 6, a: a, b: b};
	});
var $author$project$Model$Halted = function (a) {
	return {$: 5, a: a};
};
var $author$project$Model$NoVersion = {$: 2};
var $author$project$Model$OldUnit = function (a) {
	return {$: 1, a: a};
};
var $author$project$Model$Refusal = function (a) {
	return {$: 0, a: a};
};
var $author$project$Model$Unreadable = function (a) {
	return {$: 0, a: a};
};
var $author$project$Model$Version = function (a) {
	return {$: 1, a: a};
};
var $author$project$Protocol$AskStatus = {$: 9};
var $author$project$Model$AskedSet = function (a) {
	return {$: 1, a: a};
};
var $author$project$Model$AskedSince = {$: 0};
var $author$project$Protocol$Num = function (a) {
	return {$: 0, a: a};
};
var $author$project$Model$TooLarge = {$: 5};
var $author$project$Model$Checking = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Model$Faulted = function (a) {
	return {$: 7, a: a};
};
var $author$project$Model$OtherProtocol = function (a) {
	return {$: 2, a: a};
};
var $author$project$Model$RefusedUnnamed = function (a) {
	return {$: 7, a: a};
};
var $author$project$Protocol$RouteOff = {$: 1};
var $author$project$Model$UpdateEditor = {$: 0};
var $author$project$Model$heldSchema = F2(
	function (s, m) {
		return A2(
			$elm$core$Maybe$map,
			function ($) {
				return $.m;
			},
			A2(
				$elm$core$Dict$get,
				$author$project$Protocol$schemaToken(s),
				m.a3));
	});
var $elm$core$Tuple$pair = F2(
	function (a, b) {
		return _Utils_Tuple2(a, b);
	});
var $author$project$Model$adopt = function (m) {
	var _v0 = A2(
		$elm$core$Maybe$andThen,
		function (e) {
			return A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$pair(e),
				A2(
					$author$project$Model$heldSchema,
					$author$project$Protocol$EngineSchema(e),
					m));
		},
		m.o);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var e = _v1.a;
		var sch = _v1.b;
		return _Utils_update(
			m,
			{
				aJ: $elm$core$Maybe$Just(e),
				cq: A2(
					$elm$core$Maybe$withDefault,
					$author$project$Schema$empty,
					A2(
						$author$project$Model$heldSchema,
						$author$project$Protocol$MatrixSchema(e),
						m)),
				m: sch
			});
	} else {
		return m;
	}
};
var $author$project$Schema$onLast = F2(
	function (f, xs) {
		var _v0 = $elm$core$List$reverse(xs);
		if (_v0.b) {
			var last = _v0.a;
			var before = _v0.b;
			return $elm$core$List$reverse(
				A2(
					$elm$core$List$cons,
					f(last),
					before));
		} else {
			return _List_Nil;
		}
	});
var $author$project$Schema$onLastPanel = function (f) {
	return $author$project$Schema$onLast(
		function (pg) {
			return _Utils_update(
				pg,
				{
					ge: A2($author$project$Schema$onLast, f, pg.ge)
				});
		});
};
var $author$project$Schema$onMidiMap = F2(
	function (f, s) {
		return _Utils_update(
			s,
			{
				di: f(s.di)
			});
	});
var $elm$core$Dict$update = F3(
	function (targetKey, alter, dictionary) {
		var _v0 = alter(
			A2($elm$core$Dict$get, targetKey, dictionary));
		if (!_v0.$) {
			var value = _v0.a;
			return A3($elm$core$Dict$insert, targetKey, value, dictionary);
		} else {
			return A2($elm$core$Dict$remove, targetKey, dictionary);
		}
	});
var $author$project$Schema$add = F2(
	function (line, _v0) {
		var s = _v0;
		switch (line.$) {
			case 2:
				var p = line.a;
				return _Utils_update(
					s,
					{
						cW: $elm$core$Maybe$Just(p.cW),
						aj: _Utils_ap(
							A2(
								$elm$core$List$filter,
								function (x) {
									return !_Utils_eq(x.f2, p.f2);
								},
								s.aj),
							_List_fromArray(
								[
									{b6: _List_Nil, cX: $elm$core$Maybe$Nothing, ek: p.ek, f2: p.f2, ge: _List_Nil}
								]))
					});
			case 3:
				var p = line.a;
				return _Utils_update(
					s,
					{
						aj: A2(
							$author$project$Schema$onLast,
							function (pg) {
								return _Utils_update(
									pg,
									{
										ge: _Utils_ap(
											pg.ge,
											_List_fromArray(
												[
													{a6: p.a6, gf: _List_Nil, ac: _List_Nil, e2: p.e2}
												]))
									});
							},
							s.aj)
					});
			case 4:
				var p = line.a;
				var q = {cQ: p.cQ, ft: p.ft, fI: p.fI, db: p.db, ek: p.ek, de: p.de, dj: p.dj, bJ: _List_Nil, cB: p.cB, gs: p.gs};
				return _Utils_update(
					s,
					{
						fS: A3(
							$elm$core$Dict$insert,
							$author$project$Addr$key(p.cQ),
							q,
							s.fS),
						a9: A2(
							$elm$core$Dict$member,
							$author$project$Addr$key(p.cQ),
							s.fS) ? s.a9 : A2($elm$core$List$cons, p.cQ, s.a9),
						aj: A2(
							$author$project$Schema$onLastPanel,
							function (pn) {
								return _Utils_update(
									pn,
									{
										gf: _Utils_ap(
											pn.gf,
											_List_fromArray(
												[q]))
									});
							},
							s.aj)
					});
			case 5:
				var o = line.a;
				var withOpt = function (q) {
					return _Utils_eq(q.cQ, o.cQ) ? _Utils_update(
						q,
						{
							bJ: _Utils_ap(
								q.bJ,
								_List_fromArray(
									[
										_Utils_Tuple2(o.fS, o.a6)
									]))
						}) : q;
				};
				return _Utils_update(
					s,
					{
						fS: A3(
							$elm$core$Dict$update,
							$author$project$Addr$key(o.cQ),
							$elm$core$Maybe$map(withOpt),
							s.fS),
						aj: A2(
							$author$project$Schema$onLastPanel,
							function (pn) {
								return _Utils_update(
									pn,
									{
										gf: A2($elm$core$List$map, withOpt, pn.gf)
									});
							},
							s.aj)
					});
			case 6:
				var r = line.a;
				return _Utils_update(
					s,
					{
						aj: A2(
							$author$project$Schema$onLastPanel,
							function (pn) {
								return _Utils_update(
									pn,
									{
										ac: _Utils_ap(
											pn.ac,
											_List_fromArray(
												[r]))
									});
							},
							s.aj)
					});
			case 8:
				var r = line.a;
				var m = s.cq;
				return _Utils_update(
					s,
					{
						cq: _Utils_update(
							m,
							{
								cH: _Utils_ap(
									m.cH,
									_List_fromArray(
										[
											_Utils_Tuple2(r.gr, r.ek)
										]))
							})
					});
			case 9:
				var c = line.a;
				var m = s.cq;
				return _Utils_update(
					s,
					{
						cq: _Utils_update(
							m,
							{
								ch: _Utils_ap(
									m.ch,
									_List_fromArray(
										[
											_Utils_Tuple2(c.gv, c.cQ)
										]))
							})
					});
			case 10:
				var lo = line.a;
				var hi = line.b;
				var m = s.cq;
				return _Utils_update(
					s,
					{
						cq: _Utils_update(
							m,
							{
								du: $elm$core$Maybe$Just(
									_Utils_Tuple2(lo, hi))
							})
					});
			case 11:
				var n = line.a;
				var m = s.cq;
				return _Utils_update(
					s,
					{
						cq: _Utils_update(
							m,
							{
								c_: $elm$core$Maybe$Just(n)
							})
					});
			case 12:
				return s;
			case 13:
				return s;
			case 14:
				return s;
			case 7:
				return s;
			case 48:
				return s;
			case 25:
				return s;
			case 0:
				return s;
			case 15:
				return s;
			case 16:
				return s;
			case 17:
				return s;
			case 1:
				return s;
			case 18:
				return s;
			case 21:
				var c = line.a;
				return _Utils_update(
					s,
					{
						aj: A2(
							$author$project$Schema$onLast,
							function (pg) {
								return _Utils_update(
									pg,
									{
										cX: $elm$core$Maybe$Just(c)
									});
							},
							s.aj)
					});
			case 22:
				return s;
			case 23:
				return s;
			case 24:
				return s;
			case 26:
				return s;
			case 27:
				return s;
			case 28:
				return s;
			case 19:
				return s;
			case 20:
				return s;
			case 29:
				var r = line.a;
				return A2(
					$author$project$Schema$onMidiMap,
					function (mm) {
						return _Utils_update(
							mm,
							{
								co: _Utils_ap(
									mm.co,
									_List_fromArray(
										[r]))
							});
					},
					s);
			case 30:
				var r = line.a;
				return A2(
					$author$project$Schema$onMidiMap,
					function (mm) {
						return _Utils_update(
							mm,
							{
								fW: _Utils_ap(
									mm.fW,
									_List_fromArray(
										[r]))
							});
					},
					s);
			case 31:
				var ns = line.a;
				return A2(
					$author$project$Schema$onMidiMap,
					function (mm) {
						return _Utils_update(
							mm,
							{cU: ns});
					},
					s);
			case 32:
				var ns = line.a;
				return A2(
					$author$project$Schema$onMidiMap,
					function (mm) {
						return _Utils_update(
							mm,
							{dm: ns});
					},
					s);
			case 33:
				var lo = line.a;
				var hi = line.b;
				return A2(
					$author$project$Schema$onMidiMap,
					function (mm) {
						return _Utils_update(
							mm,
							{
								dC: $elm$core$Maybe$Just(
									_Utils_Tuple2(lo, hi))
							});
					},
					s);
			case 34:
				var n = line.a;
				return A2(
					$author$project$Schema$onMidiMap,
					function (mm) {
						return _Utils_update(
							mm,
							{
								dw: $elm$core$Maybe$Just(n)
							});
					},
					s);
			case 35:
				var n = line.a;
				return A2(
					$author$project$Schema$onMidiMap,
					function (mm) {
						return _Utils_update(
							mm,
							{
								bD: $elm$core$Maybe$Just(n)
							});
					},
					s);
			case 36:
				return s;
			case 37:
				return s;
			case 38:
				return s;
			case 39:
				return s;
			case 40:
				var a = line.a;
				return _Utils_update(
					s,
					{
						aj: A2(
							$author$project$Schema$onLast,
							function (pg) {
								return _Utils_update(
									pg,
									{
										b6: _Utils_ap(
											pg.b6,
											_List_fromArray(
												[a]))
									});
							},
							s.aj)
					});
			case 41:
				return s;
			case 42:
				return s;
			case 43:
				return s;
			case 44:
				return s;
			case 45:
				return s;
			case 46:
				return s;
			default:
				return s;
		}
	});
var $author$project$Model$describing = F2(
	function (a, m) {
		var _v0 = m.b;
		switch (_v0.$) {
			case 3:
				return _Utils_update(
					m,
					{
						aO: A2($author$project$Schema$add, a, m.aO)
					});
			case 0:
				return m;
			case 1:
				return m;
			case 2:
				return m;
			case 4:
				return m;
			default:
				return m;
		}
	});
var $elm$core$Dict$filter = F2(
	function (isGood, dict) {
		return A3(
			$elm$core$Dict$foldl,
			F3(
				function (k, v, d) {
					return A2(isGood, k, v) ? A3($elm$core$Dict$insert, k, v, d) : d;
				}),
			$elm$core$Dict$empty,
			dict);
	});
var $author$project$Flow$forget = F2(
	function (like, _v0) {
		var f = _v0;
		return _Utils_update(
			f,
			{
				i: A2(
					$elm$core$Dict$remove,
					$author$project$Flow$keyOf(like),
					f.i)
			});
	});
var $author$project$Flow$forgetRoutesTo = F2(
	function (dest, _v0) {
		var f = _v0;
		var to = function (l) {
			var _v2 = l.g;
			if (_v2.$ === 1) {
				var c = _v2.a;
				return A2(
					$elm$core$String$endsWith,
					':' + dest,
					$author$project$Protocol$cellKey(c));
			} else {
				return false;
			}
		};
		return _Utils_update(
			f,
			{
				i: A2(
					$elm$core$Dict$filter,
					F2(
						function (_v1, l) {
							return !to(l);
						}),
					f.i)
			});
	});
var $author$project$Schema$hasPanel = F2(
	function (name, _v0) {
		var s = _v0;
		return A2(
			$elm$core$List$any,
			function (pg) {
				return A2(
					$elm$core$List$any,
					function (pn) {
						return _Utils_eq(pn.a6, name);
					},
					pg.ge);
			},
			s.aj);
	});
var $author$project$Flow$heard = F3(
	function (like, took, _v0) {
		var f = _v0;
		var _v1 = A2(
			$elm$core$Dict$get,
			$author$project$Flow$keyOf(like),
			f.i);
		if (!_v1.$) {
			var l = _v1.a;
			return took(l.g) ? _Utils_update(
				f,
				{
					i: A2(
						$elm$core$Dict$remove,
						$author$project$Flow$keyOf(like),
						f.i)
				}) : _Utils_update(
				f,
				{
					i: A3(
						$elm$core$Dict$insert,
						$author$project$Flow$keyOf(like),
						_Utils_update(
							l,
							{aF: 2}),
						f.i)
				});
		} else {
			return f;
		}
	});
var $author$project$Model$isMixerKey = F2(
	function (k, m) {
		return A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				function (a) {
					return A2($author$project$Model$isMixer, a, m);
				},
				$author$project$Addr$fromWire(k)));
	});
var $author$project$Model$isOrbitKey = F2(
	function (k, m) {
		return A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				function (a) {
					return A2($author$project$Model$isOrbit, a, m);
				},
				$author$project$Addr$fromWire(k)));
	});
var $author$project$Model$isSettingsKey = F2(
	function (k, m) {
		return A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				function (a) {
					return A2($author$project$Model$isSettings, a, m);
				},
				$author$project$Addr$fromWire(k)));
	});
var $author$project$Model$mixerOnly = function (m) {
	return _Utils_update(
		m,
		{
			G: A2(
				$elm$core$Dict$filter,
				F2(
					function (k, _v0) {
						return A2($author$project$Model$isMixerKey, k, m) || (A2($author$project$Model$isSettingsKey, k, m) || A2($author$project$Model$isOrbitKey, k, m));
					}),
				m.G),
			V: A2(
				$elm$core$Dict$filter,
				F2(
					function (k, _v1) {
						return A2($author$project$Schema$hasPanel, k, m.az);
					}),
				m.V)
		});
};
var $author$project$Model$nextSeat = function (_v0) {
	var n = _v0;
	return n + 1;
};
var $elm$core$Set$remove = F2(
	function (key, _v0) {
		var dict = _v0;
		return A2($elm$core$Dict$remove, key, dict);
	});
var $author$project$Protocol$ringNoToInt = function (_v0) {
	var n = _v0;
	return n;
};
var $author$project$Protocol$rowIndexToInt = function (_v0) {
	var n = _v0;
	return n;
};
var $author$project$Protocol$sceneNoToInt = function (_v0) {
	var n = _v0;
	return n;
};
var $author$project$Protocol$segmentToInt = function (_v0) {
	var n = _v0;
	return n;
};
var $author$project$Model$setRefused = F4(
	function (sent, a, why, m) {
		if (!sent.$) {
			return A2(
				$author$project$Model$keep,
				$author$project$Model$Refusal(
					{bg: sent, aY: why}),
				m);
		} else {
			return A2(
				$elm$core$String$contains,
				$author$project$Addr$key(a),
				why) ? A2(
				$author$project$Model$keep,
				$author$project$Model$Refusal(
					{bg: $elm$core$Maybe$Nothing, aY: why}),
				m) : A2(
				$author$project$Model$keep,
				$author$project$Model$Refusal(
					{
						bg: $elm$core$Maybe$Nothing,
						aY: $author$project$Addr$key(a) + (': ' + why)
					}),
				m);
		}
	});
var $author$project$Protocol$stepNoToInt = function (_v0) {
	var n = _v0;
	return n;
};
var $author$project$Protocol$amountToInt = function (_v0) {
	var n = _v0;
	return n;
};
var $author$project$Model$tookRoute = F2(
	function (amount, e) {
		if (e.$ === 1) {
			if (!e.b.$) {
				var a = e.b.a;
				return _Utils_eq(
					amount,
					$elm$core$Maybe$Just(
						$author$project$Protocol$amountToInt(a)));
			} else {
				var _v1 = e.b;
				return _Utils_eq(amount, $elm$core$Maybe$Nothing);
			}
		} else {
			return false;
		}
	});
var $elm$core$Basics$negate = function (n) {
	return -n;
};
var $elm$core$Basics$abs = function (n) {
	return (n < 0) ? (-n) : n;
};
var $author$project$Protocol$optIndexToInt = function (_v0) {
	var i = _v0;
	return i;
};
var $author$project$Model$tookValue = F2(
	function (x, e) {
		if (!e.$) {
			switch (e.b.$) {
				case 0:
					var v = e.b.a;
					return _Utils_cmp(
						$elm$core$Basics$abs(v - x),
						0.0001 * A2(
							$elm$core$Basics$max,
							1,
							$elm$core$Basics$abs(v))) < 1;
				case 2:
					var i = e.b.a;
					return _Utils_eq(
						$author$project$Protocol$optIndexToInt(i),
						x);
				default:
					return false;
			}
		} else {
			return false;
		}
	});
var $author$project$Model$answer = F2(
	function (a, m) {
		switch (a.$) {
			case 0:
				switch (a.a.$) {
					case 0:
						var h = a.a.a;
						return _Utils_update(
							m,
							{
								o: $elm$core$Maybe$Just(h.o),
								fG: $elm$core$Maybe$Just(h.fk),
								ez: $elm$core$Maybe$Just(h.ez),
								aA: A3(
									$elm$core$Dict$insert,
									$author$project$Unit$partNumber(h.ez),
									h.o,
									m.aA)
							});
					case 1:
						var n = a.a.a;
						return _Utils_update(
							m,
							{
								b: $author$project$Model$Halted(
									$author$project$Model$OtherProtocol(n))
							});
					default:
						var n = a.a.a;
						return _Utils_update(
							m,
							{
								b: $author$project$Model$Halted(
									$author$project$Model$OtherProtocol(n))
							});
				}
			case 48:
				if (a.a.$ === 1) {
					return _Utils_update(
						m,
						{
							f: $elm$core$Maybe$Nothing,
							b: $author$project$Model$Halted($author$project$Model$UpdateEditor)
						});
				} else {
					var f = a.a;
					return _Utils_update(
						m,
						{
							f: $elm$core$Maybe$Nothing,
							b: $author$project$Model$Halted(
								$author$project$Model$Faulted(f))
						});
				}
			case 1:
				var r = a.a;
				var _v1 = m.b;
				switch (_v1.$) {
					case 1:
						if (_v1.b.$ === 1) {
							var s = _v1.a;
							var _v2 = _v1.b;
							return _Utils_eq(r.m, s) ? _Utils_update(
								m,
								{
									b: A2(
										$author$project$Model$Checking,
										s,
										$elm$core$Maybe$Just(
											{r: r.r, aj: r.aj}))
								}) : m;
						} else {
							return m;
						}
					case 0:
						return m;
					case 2:
						return m;
					case 3:
						return m;
					case 4:
						return m;
					default:
						return m;
				}
			case 17:
				var p = a.a;
				var e = a.b;
				return $author$project$Model$adopt(
					$author$project$Model$mixerOnly(
						_Utils_update(
							m,
							{
								M: (!_Utils_eq(
									m.o,
									$elm$core$Maybe$Just(e))) ? A2(
									$elm$core$Set$remove,
									$author$project$Protocol$schemaToken(
										$author$project$Protocol$MatrixSchema(e)),
									A2(
										$elm$core$Set$remove,
										$author$project$Protocol$schemaToken(
											$author$project$Protocol$EngineSchema(e)),
										m.M)) : m.M,
								o: $elm$core$Maybe$Just(e),
								ez: $elm$core$Maybe$Just(p),
								aA: A3(
									$elm$core$Dict$insert,
									$author$project$Unit$partNumber(p),
									e,
									m.aA),
								l: $elm$core$Dict$empty,
								ac: $elm$core$Dict$empty,
								ad: (_Utils_eq(
									m.ez,
									$elm$core$Maybe$Just(p)) && _Utils_eq(
									m.o,
									$elm$core$Maybe$Just(e))) ? m.ad : $author$project$Model$nextSeat(m.ad),
								dB: $elm$core$Maybe$Nothing,
								bm: true
							})));
			case 18:
				return _Utils_update(
					m,
					{
						G: A2(
							$elm$core$Dict$filter,
							F2(
								function (k, _v3) {
									return !A2($author$project$Model$isMixerKey, k, m);
								}),
							m.G),
						V: A2(
							$elm$core$Dict$filter,
							F2(
								function (k, _v4) {
									return !A2($author$project$Schema$hasPanel, k, m.az);
								}),
							m.V)
					});
			case 3:
				var p = a.a;
				if (_Utils_eq(m.b, $author$project$Model$Following)) {
					var _v5 = p.e2;
					if (!_v5.$) {
						var v = _v5.a;
						return _Utils_update(
							m,
							{
								V: A3($elm$core$Dict$insert, p.a6, v, m.V)
							});
					} else {
						return _Utils_update(
							m,
							{
								V: A2($elm$core$Dict$remove, p.a6, m.V)
							});
					}
				} else {
					return A2($author$project$Model$describing, a, m);
				}
			case 15:
				var v = a.a;
				return (!A2($author$project$Model$isDescribed, v.cQ, m)) ? m : _Utils_update(
					m,
					{
						c: A3(
							$author$project$Flow$heard,
							A2(
								$author$project$Flow$SetTo,
								v.cQ,
								$author$project$Protocol$Num(v.aU)),
							$author$project$Model$tookValue(v.aU),
							m.c),
						l: A2(
							$elm$core$Dict$remove,
							$author$project$Addr$key(v.cQ),
							m.l),
						G: A3(
							$elm$core$Dict$insert,
							$author$project$Addr$key(v.cQ),
							{c$: $elm$core$Maybe$Nothing, bI: v.bI, aU: v.aU, aD: v.aD},
							m.G)
					});
			case 16:
				var dim = a.a;
				return _Utils_update(
					m,
					{
						G: A3(
							$elm$core$Dict$update,
							$author$project$Addr$key(dim.cQ),
							$elm$core$Maybe$map(
								function (value) {
									return _Utils_update(
										value,
										{
											c$: $elm$core$Maybe$Just(
												{bI: dim.bI, aD: dim.aD})
										});
								}),
							m.G)
					});
			case 20:
				var n = a.a;
				return m.bm ? m : A2(
					$author$project$Model$keep,
					$author$project$Model$RefusedUnnamed(n),
					m);
			case 19:
				var at = a.a;
				var why = a.b;
				return (m.bm || _Utils_eq(
					A2($author$project$Schema$param, at, m.m),
					$elm$core$Maybe$Nothing)) ? m : A4(
					$author$project$Model$setRefused,
					$elm$core$Maybe$Nothing,
					at,
					why,
					_Utils_update(
						m,
						{
							c: A2(
								$author$project$Flow$forgetRoutesTo,
								$author$project$Addr$key(at),
								A2(
									$author$project$Flow$forget,
									A2(
										$author$project$Flow$SetTo,
										at,
										$author$project$Protocol$Num(0)),
									m.c)),
							l: A3(
								$elm$core$Dict$insert,
								$author$project$Addr$key(at),
								why,
								m.l)
						}));
			case 7:
				var text = a.a;
				return _Utils_eq(m.b, $author$project$Model$Following) ? _Utils_update(
					m,
					{
						dB: $elm$core$Maybe$Just(text)
					}) : A2($author$project$Model$describing, a, m);
			case 2:
				return A2($author$project$Model$describing, a, m);
			case 4:
				return A2($author$project$Model$describing, a, m);
			case 5:
				return A2($author$project$Model$describing, a, m);
			case 6:
				return A2($author$project$Model$describing, a, m);
			case 8:
				return A2($author$project$Model$describing, a, m);
			case 9:
				return A2($author$project$Model$describing, a, m);
			case 10:
				return A2($author$project$Model$describing, a, m);
			case 11:
				return A2($author$project$Model$describing, a, m);
			case 12:
				return _Utils_update(
					m,
					{ac: $elm$core$Dict$empty});
			case 13:
				var r = a.a;
				return _Utils_update(
					m,
					{
						c: A3(
							$author$project$Flow$heard,
							A2($author$project$Flow$RouteOf, r.dV, $author$project$Protocol$RouteOff),
							$author$project$Model$tookRoute(
								$elm$core$Maybe$Just(r.cR)),
							m.c),
						ac: A3(
							$elm$core$Dict$insert,
							$author$project$Protocol$cellKey(r.dV),
							{cR: r.cR, aD: r.aD},
							m.ac)
					});
			case 14:
				var c = a.a;
				return _Utils_update(
					m,
					{
						c: A3(
							$author$project$Flow$heard,
							A2($author$project$Flow$RouteOf, c, $author$project$Protocol$RouteOff),
							$author$project$Model$tookRoute($elm$core$Maybe$Nothing),
							m.c),
						ac: A2(
							$elm$core$Dict$remove,
							$author$project$Protocol$cellKey(c),
							m.ac)
					});
			case 21:
				return A2($author$project$Model$describing, a, m);
			case 22:
				return _Utils_update(
					m,
					{a5: $elm$core$Maybe$Nothing, cw: $elm$core$Maybe$Nothing, bW: $elm$core$Dict$empty, cJ: $elm$core$Maybe$Nothing});
			case 23:
				var p = a.a;
				return _Utils_update(
					m,
					{
						cw: $elm$core$Maybe$Just(p)
					});
			case 25:
				var p = a.a;
				var e = a.b;
				return _Utils_update(
					m,
					{
						aA: A3(
							$elm$core$Dict$insert,
							$author$project$Unit$partNumber(p),
							e,
							m.aA)
					});
			case 24:
				var snd = a.a;
				return _Utils_update(
					m,
					{
						bW: A3(
							$elm$core$Dict$insert,
							$author$project$Unit$partNumber(snd.ez),
							{a6: snd.a6, bX: snd.bX},
							m.bW)
					});
			case 26:
				var t = a.a;
				return _Utils_update(
					m,
					{
						cJ: $elm$core$Maybe$Just(t)
					});
			case 27:
				var r = a.a;
				return _Utils_update(
					m,
					{
						a5: $elm$core$Maybe$Just(
							{dl: r.dl, cx: _List_Nil})
					});
			case 28:
				var pr = a.a;
				return _Utils_update(
					m,
					{
						a5: A2(
							$elm$core$Maybe$map,
							function (l) {
								return _Utils_update(
									l,
									{
										cx: _Utils_ap(
											l.cx,
											_List_fromArray(
												[pr]))
									});
							},
							m.a5)
					});
			case 29:
				return A2($author$project$Model$describing, a, m);
			case 30:
				return A2($author$project$Model$describing, a, m);
			case 31:
				return A2($author$project$Model$describing, a, m);
			case 32:
				return A2($author$project$Model$describing, a, m);
			case 33:
				return A2($author$project$Model$describing, a, m);
			case 34:
				return A2($author$project$Model$describing, a, m);
			case 35:
				return A2($author$project$Model$describing, a, m);
			case 36:
				var h = a.a;
				return _Utils_update(
					m,
					{
						ah: $elm$core$Maybe$Nothing,
						bC: _List_Nil,
						dd: $elm$core$Maybe$Just(h),
						bD: $elm$core$Dict$empty,
						bV: $elm$core$Dict$empty
					});
			case 37:
				var r = a.a;
				var reading = {cQ: r.cQ, c0: r.c0, c9: r.c9, db: r.db, de: r.de, dj: r.dj, bX: r.bX};
				var _v6 = r.go;
				if (!_v6.$) {
					var i = _v6.a;
					return _Utils_update(
						m,
						{
							bV: A3(
								$elm$core$Dict$insert,
								$author$project$Protocol$rowIndexToInt(i),
								reading,
								m.bV)
						});
				} else {
					var i = _v6.a;
					return _Utils_update(
						m,
						{
							bD: A3(
								$elm$core$Dict$insert,
								$author$project$Protocol$rowIndexToInt(i),
								reading,
								m.bD)
						});
				}
			case 38:
				var l = a.a;
				return _Utils_update(
					m,
					{
						ah: $elm$core$Maybe$Just(l)
					});
			case 39:
				var name = a.a;
				return _Utils_update(
					m,
					{
						bC: _Utils_ap(
							m.bC,
							_List_fromArray(
								[name]))
					});
			case 40:
				return A2($author$project$Model$describing, a, m);
			case 41:
				return _Utils_update(
					m,
					{
						bv: $elm$core$Dict$empty,
						bP: $elm$core$Dict$empty,
						cB: $elm$core$Maybe$Nothing,
						cF: $elm$core$Dict$empty,
						cG: $elm$core$Maybe$Nothing,
						bY: $elm$core$Dict$empty,
						G: A2(
							$elm$core$Dict$filter,
							F2(
								function (k, _v7) {
									return !A2($author$project$Model$isOrbitKey, k, m);
								}),
							m.G)
					});
			case 42:
				var g = a.a;
				return _Utils_update(
					m,
					{
						cG: $elm$core$Maybe$Just(g)
					});
			case 43:
				var sl = a.a;
				return _Utils_update(
					m,
					{
						cF: A3(
							$elm$core$Dict$insert,
							$author$project$Protocol$sceneNoToInt(sl.gq),
							{eO: sl.eO, eU: sl.eU},
							m.cF)
					});
			case 44:
				var sg = a.a;
				var d = a.b;
				return _Utils_update(
					m,
					{
						bv: A3(
							$elm$core$Dict$insert,
							$author$project$Protocol$segmentToInt(sg),
							d,
							m.bv)
					});
			case 45:
				var mask = a.a;
				return _Utils_update(
					m,
					{
						cB: $elm$core$Maybe$Just(mask)
					});
			case 46:
				var r = a.a;
				var i = a.b;
				var n = a.c;
				return _Utils_update(
					m,
					{
						bY: A3(
							$elm$core$Dict$insert,
							_Utils_Tuple2(
								$author$project$Protocol$ringNoToInt(r),
								$author$project$Protocol$stepNoToInt(i)),
							n,
							m.bY)
					});
			default:
				var r = a.a;
				var ns = a.b;
				return _Utils_update(
					m,
					{
						bP: A3(
							$elm$core$Dict$insert,
							$author$project$Protocol$ringNoToInt(r),
							ns,
							m.bP)
					});
		}
	});
var $author$project$Flow$answerLost = function (_v0) {
	var f = _v0;
	return _Utils_update(
		f,
		{
			w: A2(
				$elm$core$Maybe$map,
				function (s) {
					return _Utils_update(
						s,
						{
							K: $elm$time$Time$millisToPosix(-1000000000000)
						});
				},
				f.w)
		});
};
var $author$project$Model$AskedOther = {$: 2};
var $author$project$Model$askedBy = function (c) {
	switch (c.$) {
		case 5:
			return $author$project$Model$AskedSince;
		case 4:
			var a = c.a;
			return $author$project$Model$AskedSet(a);
		case 0:
			return $author$project$Model$AskedOther;
		case 1:
			return $author$project$Model$AskedOther;
		case 2:
			return $author$project$Model$AskedOther;
		case 3:
			return $author$project$Model$AskedOther;
		case 6:
			return $author$project$Model$AskedOther;
		case 7:
			return $author$project$Model$AskedOther;
		case 8:
			return $author$project$Model$AskedOther;
		case 9:
			return $author$project$Model$AskedOther;
		case 10:
			return $author$project$Model$AskedOther;
		case 11:
			return $author$project$Model$AskedOther;
		case 12:
			return $author$project$Model$AskedOther;
		case 13:
			return $author$project$Model$AskedOther;
		default:
			return $author$project$Model$AskedOther;
	}
};
var $author$project$Model$answered = F2(
	function (fits, m) {
		var split = F2(
			function (skipped, cs) {
				split:
				while (true) {
					if (cs.b) {
						var c = cs.a;
						var rest = cs.b;
						if (fits(
							$author$project$Model$askedBy(c))) {
							return $elm$core$Maybe$Just(
								_Utils_Tuple2(skipped, rest));
						} else {
							var $temp$skipped = A2($elm$core$List$cons, c, skipped),
								$temp$cs = rest;
							skipped = $temp$skipped;
							cs = $temp$cs;
							continue split;
						}
					} else {
						return $elm$core$Maybe$Nothing;
					}
				}
			});
		var _v1 = A2(split, _List_Nil, m.e);
		if (!_v1.$) {
			var _v2 = _v1.a;
			var skipped = _v2.a;
			var rest = _v2.b;
			var _v3 = $author$project$Flow$inFlight(m.c);
			if (!_v3.$) {
				var c = _v3.a;
				return A2($elm$core$List$member, c, skipped) ? _Utils_update(
					m,
					{
						e: _Utils_ap(
							rest,
							_List_fromArray(
								[c])),
						c: $author$project$Flow$answerLost(m.c)
					}) : _Utils_update(
					m,
					{e: rest});
			} else {
				return _Utils_update(
					m,
					{e: rest});
			}
		} else {
			return m;
		}
	});
var $author$project$Flow$busyTries = 8;
var $elm$core$Basics$min = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) < 0) ? x : y;
	});
var $elm$core$Basics$pow = _Basics_pow;
var $author$project$Flow$busyWaitMs = function (n) {
	return A2(
		$elm$core$Basics$min,
		1000,
		50 * A2($elm$core$Basics$pow, 2, n - 1));
};
var $elm$time$Time$posixToMillis = function (_v0) {
	var millis = _v0;
	return millis;
};
var $author$project$Model$RefusedBy = function (a) {
	return {$: 3, a: a};
};
var $author$project$Model$refused = F2(
	function (why, m) {
		return _Utils_update(
			m,
			{
				f: $elm$core$Maybe$Nothing,
				b: $author$project$Model$Halted(
					$author$project$Model$RefusedBy(why))
			});
	});
var $author$project$Model$connectBusy = F2(
	function (why, m) {
		return ((why === 'busy') && (_Utils_cmp(m.B + 1, $author$project$Flow$busyTries) < 0)) ? _Utils_update(
			m,
			{
				f: $elm$core$Maybe$Nothing,
				B: m.B + 1,
				bb: $elm$core$Maybe$Just(
					$elm$time$Time$millisToPosix(
						$elm$time$Time$posixToMillis(m.t) + $author$project$Flow$busyWaitMs(m.B + 1)))
			}) : A2(
			$author$project$Model$refused,
			why,
			_Utils_update(
				m,
				{B: 0}));
	});
var $elm$core$List$head = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(x);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Model$Describing = F3(
	function (a, b, c) {
		return {$: 3, a: a, b: b, c: c};
	});
var $author$project$Model$Store = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Model$WrongHash = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Protocol$supported = 4;
var $elm$core$String$concat = function (strings) {
	return A2($elm$core$String$join, '', strings);
};
var $elm$core$Bitwise$and = _Bitwise_and;
var $elm$core$Bitwise$shiftRightZfBy = _Bitwise_shiftRightZfBy;
var $author$project$Hash$limbHex = function (n) {
	var hexDigit = function (shift) {
		var d = 15 & (n >>> shift);
		return A3($elm$core$String$slice, d, d + 1, '0123456789abcdef');
	};
	return $elm$core$String$concat(
		A2(
			$elm$core$List$map,
			hexDigit,
			_List_fromArray(
				[12, 8, 4, 0])));
};
var $author$project$Hash$toHex = function (_v0) {
	var a3 = _v0.a;
	var a2 = _v0.b;
	var a1 = _v0.c;
	var a0 = _v0.d;
	return $elm$core$String$concat(
		A2(
			$elm$core$List$map,
			$author$project$Hash$limbHex,
			_List_fromArray(
				[a3, a2, a1, a0])));
};
var $author$project$Model$cacheKey = F2(
	function (s, h) {
		return A2(
			$elm$core$String$join,
			'/',
			_List_fromArray(
				[
					$elm$core$String$fromInt($author$project$Protocol$supported),
					$author$project$Protocol$schemaToken(s),
					$author$project$Hash$toHex(h)
				]));
	});
var $author$project$Protocol$MapSchema = {$: 4};
var $author$project$Protocol$MixerSchema = {$: 1};
var $author$project$Protocol$OrbitSchema = {$: 5};
var $author$project$Protocol$SettingsSchema = {$: 3};
var $author$project$Model$readNext = function (m) {
	var lacks = function (s) {
		return !A2(
			$elm$core$Set$member,
			$author$project$Protocol$schemaToken(s),
			m.M);
	};
	var go = function (st) {
		return _Utils_update(
			m,
			{b: st});
	};
	var _v0 = m.o;
	if (!_v0.$) {
		var e = _v0.a;
		return lacks(
			$author$project$Protocol$EngineSchema(e)) ? go(
			A2(
				$author$project$Model$Checking,
				$author$project$Protocol$EngineSchema(e),
				$elm$core$Maybe$Nothing)) : (lacks($author$project$Protocol$MixerSchema) ? go(
			A2($author$project$Model$Checking, $author$project$Protocol$MixerSchema, $elm$core$Maybe$Nothing)) : (lacks(
			$author$project$Protocol$MatrixSchema(e)) ? go(
			A2(
				$author$project$Model$Checking,
				$author$project$Protocol$MatrixSchema(e),
				$elm$core$Maybe$Nothing)) : (lacks($author$project$Protocol$SettingsSchema) ? go(
			A2($author$project$Model$Checking, $author$project$Protocol$SettingsSchema, $elm$core$Maybe$Nothing)) : (lacks($author$project$Protocol$MapSchema) ? go(
			A2($author$project$Model$Checking, $author$project$Protocol$MapSchema, $elm$core$Maybe$Nothing)) : (lacks($author$project$Protocol$OrbitSchema) ? go(
			A2($author$project$Model$Checking, $author$project$Protocol$OrbitSchema, $elm$core$Maybe$Nothing)) : go($author$project$Model$Following))))));
	} else {
		return go(
			$author$project$Model$Halted($author$project$Model$UpdateEditor));
	}
};
var $author$project$Model$following = F4(
	function (g, owed, more, m0) {
		var m = _Utils_update(
			m0,
			{
				be: m0.be || A2(
					$elm$core$Maybe$withDefault,
					false,
					A2(
						$elm$core$Maybe$map,
						function (h) {
							return _Utils_cmp(
								$author$project$Unit$genToInt(g),
								$author$project$Unit$genToInt(h)) < 0;
						},
						m0.aL))
			});
		var m1 = (!owed) ? _Utils_update(
			m,
			{
				e: A2(
					$elm$core$List$filter,
					function (c) {
						return !_Utils_eq(
							$author$project$Model$askedBy(c),
							$author$project$Model$AskedSince);
					},
					m.e)
			}) : m;
		var quiet = (!owed) && ((!more) && $elm$core$List$isEmpty(m1.e));
		return (quiet && m.be) ? _Utils_update(
			m1,
			{
				f: $elm$core$Maybe$Nothing,
				M: $elm$core$Set$empty,
				aL: $elm$core$Maybe$Nothing,
				av: false,
				q: 0,
				l: $elm$core$Dict$empty,
				be: false,
				ad: $author$project$Model$nextSeat(m.ad),
				b: $author$project$Model$Greeting
			}) : ((quiet && ((!_Utils_eq(m.o, $elm$core$Maybe$Nothing)) && ((!_Utils_eq(m.o, m.aJ)) || $author$project$Model$unchecked(m)))) ? $author$project$Model$readNext(
			$author$project$Model$adopt(
				$author$project$Model$mixerOnly(
					_Utils_update(
						m1,
						{f: $elm$core$Maybe$Nothing, aL: $elm$core$Maybe$Nothing, av: false, q: 0, l: $elm$core$Dict$empty, ac: $elm$core$Dict$empty})))) : _Utils_update(
			m1,
			{
				f: (owed > 0) ? $elm$core$Maybe$Just(m.t) : $elm$core$Maybe$Nothing,
				aL: $elm$core$Maybe$Just(g),
				av: owed > 0,
				q: owed
			}));
	});
var $elm$core$Set$insert = F2(
	function (key, _v0) {
		var dict = _v0;
		return A3($elm$core$Dict$insert, key, 0, dict);
	});
var $author$project$Model$install = F3(
	function (s, h, m) {
		var m1 = _Utils_update(
			m,
			{
				M: A2(
					$elm$core$Set$insert,
					$author$project$Protocol$schemaToken(s),
					m.M),
				a3: A3(
					$elm$core$Dict$insert,
					$author$project$Protocol$schemaToken(s),
					h,
					m.a3)
			});
		switch (s.$) {
			case 1:
				return _Utils_update(
					m1,
					{az: h.m});
			case 0:
				var e = s.a;
				return _Utils_eq(
					m.o,
					$elm$core$Maybe$Just(e)) ? _Utils_update(
					m1,
					{
						aJ: $elm$core$Maybe$Just(e),
						m: h.m
					}) : m1;
			case 2:
				var e = s.a;
				return _Utils_eq(
					m.o,
					$elm$core$Maybe$Just(e)) ? _Utils_update(
					m1,
					{cq: h.m}) : m1;
			case 3:
				return _Utils_update(
					m1,
					{bU: h.m});
			case 4:
				return _Utils_update(
					m1,
					{di: h.m});
			default:
				return _Utils_update(
					m1,
					{bK: h.m});
		}
	});
var $author$project$Protocol$PageNo = $elm$core$Basics$identity;
var $author$project$Protocol$nextPage = function (_v0) {
	var n = _v0;
	return n + 1;
};
var $author$project$Hash$Hash = F4(
	function (a, b, c, d) {
		return {$: 0, a: a, b: b, c: c, d: d};
	});
var $author$project$Hash$low = $elm$core$Bitwise$and(65535);
var $elm$core$Bitwise$shiftLeftBy = _Bitwise_shiftLeftBy;
var $elm$core$Bitwise$xor = _Bitwise_xor;
var $author$project$Hash$byte = F2(
	function (b, _v0) {
		var a3 = _v0.a;
		var a2 = _v0.b;
		var a1 = _v0.c;
		var a0 = _v0.d;
		var x0 = a0 ^ b;
		var p0 = x0 * 435;
		var p1 = (a1 * 435) + (p0 >>> 16);
		var p2 = ((a2 * 435) + (p1 >>> 16)) + $author$project$Hash$low(x0 << 8);
		var p3 = (((a3 * 435) + (p2 >>> 16)) + (x0 >>> 8)) + $author$project$Hash$low(a1 << 8);
		return A4(
			$author$project$Hash$Hash,
			$author$project$Hash$low(p3),
			$author$project$Hash$low(p2),
			$author$project$Hash$low(p1),
			$author$project$Hash$low(p0));
	});
var $elm$core$Bitwise$or = _Bitwise_or;
var $author$project$Hash$char = F2(
	function (c, h) {
		var n = $elm$core$Char$toCode(c);
		var tail = function (shift) {
			return $author$project$Hash$byte(128 | (63 & (n >>> shift)));
		};
		return (n < 128) ? A2($author$project$Hash$byte, n, h) : ((n < 2048) ? A2(
			tail,
			0,
			A2($author$project$Hash$byte, 192 | (n >>> 6), h)) : ((n < 65536) ? A2(
			tail,
			0,
			A2(
				tail,
				6,
				A2($author$project$Hash$byte, 224 | (n >>> 12), h))) : A2(
			tail,
			0,
			A2(
				tail,
				6,
				A2(
					tail,
					12,
					A2($author$project$Hash$byte, 240 | (n >>> 18), h))))));
	});
var $elm$core$String$foldl = _String_foldl;
var $author$project$Hash$offset = A4($author$project$Hash$Hash, 52210, 40164, 33826, 8997);
var $author$project$Hash$ofLines = A2(
	$elm$core$List$foldl,
	F2(
		function (l, h) {
			return A2(
				$author$project$Hash$byte,
				10,
				A3($elm$core$String$foldl, $author$project$Hash$char, h, l));
		}),
	$author$project$Hash$offset);
var $author$project$Protocol$pageNoToInt = function (_v0) {
	var n = _v0;
	return n;
};
var $author$project$Model$Recalling = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Model$Remember = function (a) {
	return {$: 1, a: a};
};
var $author$project$Model$recall = F3(
	function (s, r, m) {
		return (!r.aj) ? _Utils_Tuple2(
			$author$project$Model$readNext(
				A3(
					$author$project$Model$install,
					s,
					{r: r.r, m: $author$project$Schema$empty},
					m)),
			_List_Nil) : _Utils_Tuple2(
			_Utils_update(
				m,
				{
					f: $elm$core$Maybe$Just(m.t),
					b: A2($author$project$Model$Recalling, s, r)
				}),
			_List_fromArray(
				[
					$author$project$Model$Remember(
					A2($author$project$Model$cacheKey, s, r.r))
				]));
	});
var $author$project$Model$ok = F3(
	function (done, more, m0) {
		var m = _Utils_update(
			m0,
			{bm: false});
		var _v0 = m.b;
		switch (_v0.$) {
			case 0:
				return _Utils_Tuple2(
					$author$project$Model$readNext(
						_Utils_update(
							m,
							{f: $elm$core$Maybe$Nothing, q: 0})),
					_List_Nil);
			case 1:
				if (!_v0.b.$) {
					var s = _v0.a;
					var r = _v0.b.a;
					var m1 = _Utils_update(
						m,
						{f: $elm$core$Maybe$Nothing, q: 0});
					var _v1 = A2(
						$elm$core$Dict$get,
						$author$project$Protocol$schemaToken(s),
						m.a3);
					if (!_v1.$) {
						var h = _v1.a;
						return _Utils_eq(h.r, r.r) ? _Utils_Tuple2(
							$author$project$Model$readNext(
								A3($author$project$Model$install, s, h, m1)),
							_List_Nil) : A3($author$project$Model$recall, s, r, m1);
					} else {
						return A3($author$project$Model$recall, s, r, m1);
					}
				} else {
					var _v2 = _v0.b;
					return _Utils_Tuple2(
						_Utils_update(
							m,
							{
								f: $elm$core$Maybe$Nothing,
								b: $author$project$Model$Halted($author$project$Model$UpdateEditor)
							}),
						_List_Nil);
				}
			case 2:
				return _Utils_Tuple2(m, _List_Nil);
			case 3:
				var s = _v0.a;
				var r = _v0.b;
				var n = _v0.c;
				var m1 = _Utils_update(
					m,
					{f: $elm$core$Maybe$Nothing, q: 0});
				if (_Utils_cmp(
					$author$project$Protocol$pageNoToInt(n) + 1,
					r.aj) < 0) {
					return _Utils_Tuple2(
						_Utils_update(
							m1,
							{
								b: A3(
									$author$project$Model$Describing,
									s,
									r,
									$author$project$Protocol$nextPage(n))
							}),
						_List_Nil);
				} else {
					var lines = $elm$core$List$reverse(m.aP);
					var read_ = $author$project$Hash$ofLines(lines);
					return _Utils_eq(read_, r.r) ? _Utils_Tuple2(
						$author$project$Model$readNext(
							A3(
								$author$project$Model$install,
								s,
								{r: r.r, m: m.aO},
								_Utils_update(
									m1,
									{aO: $author$project$Schema$empty, aP: _List_Nil}))),
						_List_fromArray(
							[
								A2(
								$author$project$Model$Store,
								A2($author$project$Model$cacheKey, s, r.r),
								lines)
							])) : _Utils_Tuple2(
						_Utils_update(
							m1,
							{
								b: $author$project$Model$Halted(
									A2(
										$author$project$Model$BadSchema,
										s,
										A2($author$project$Model$WrongHash, r.r, read_)))
							}),
						_List_Nil);
				}
			case 4:
				if (!done.$) {
					var g = done.a;
					return _Utils_Tuple2(
						A4(
							$author$project$Model$following,
							g,
							A2($elm$core$Basics$max, 0, m.q - 1),
							more,
							_Utils_update(
								m,
								{B: 0, bb: $elm$core$Maybe$Nothing})),
						_List_Nil);
				} else {
					return _Utils_Tuple2(m, _List_Nil);
				}
			default:
				return _Utils_Tuple2(m, _List_Nil);
		}
	});
var $author$project$Model$BusyGaveUp = function (a) {
	return {$: 5, a: a};
};
var $elm$core$Basics$ge = _Utils_ge;
var $author$project$Flow$busy = F2(
	function (now, _v0) {
		var f = _v0;
		var _v1 = f.w;
		if (_v1.$ === 1) {
			return _Utils_Tuple2(f, $elm$core$Maybe$Nothing);
		} else {
			var s = _v1.a;
			var run = f.bs + 1;
			return (_Utils_cmp(run, $author$project$Flow$busyTries) > -1) ? _Utils_Tuple2(
				_Utils_update(
					f,
					{
						bs: 0,
						k: A2(
							$elm$core$Dict$remove,
							$author$project$Flow$keyOf(s.g),
							f.k),
						bh: $elm$core$Maybe$Just(now),
						w: $elm$core$Maybe$Nothing
					}),
				$elm$core$Maybe$Just(
					$author$project$Flow$command(s.g))) : _Utils_Tuple2(
				_Utils_update(
					f,
					{
						bs: run,
						k: A2(
							$elm$core$Dict$member,
							$author$project$Flow$keyOf(s.g),
							f.k) ? f.k : A3(
							$elm$core$Dict$insert,
							$author$project$Flow$keyOf(s.g),
							_Utils_Tuple2(-1, s.g),
							f.k),
						bh: $elm$core$Maybe$Just(
							$elm$time$Time$millisToPosix(
								$elm$time$Time$posixToMillis(now) + $author$project$Flow$busyWaitMs(run))),
						w: $elm$core$Maybe$Nothing
					}),
				$elm$core$Maybe$Nothing);
		}
	});
var $elm$core$List$drop = F2(
	function (n, list) {
		drop:
		while (true) {
			if (n <= 0) {
				return list;
			} else {
				if (!list.b) {
					return list;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs;
					n = $temp$n;
					list = $temp$list;
					continue drop;
				}
			}
		}
	});
var $author$project$Model$isRead = function (c) {
	_v0$7:
	while (true) {
		switch (c.$) {
			case 0:
				return true;
			case 1:
				return true;
			case 2:
				return true;
			case 3:
				return true;
			case 5:
				return true;
			case 8:
				return true;
			case 13:
				if (c.a.$ === 7) {
					var _v1 = c.a;
					return true;
				} else {
					break _v0$7;
				}
			default:
				break _v0$7;
		}
	}
	return false;
};
var $author$project$Model$readBusy = F2(
	function (c, m) {
		var inARow = m.B + 1;
		var waited = _Utils_update(
			m,
			{
				q: _Utils_eq(
					$author$project$Model$askedBy(c),
					$author$project$Model$AskedSince) ? A2($elm$core$Basics$max, 0, m.q - 1) : m.q,
				B: inARow,
				bb: $elm$core$Maybe$Just(
					$elm$time$Time$millisToPosix(
						$elm$time$Time$posixToMillis(m.t) + $author$project$Flow$busyWaitMs(inARow)))
			});
		return (_Utils_cmp(inARow, $author$project$Flow$busyTries) > -1) ? A2(
			$author$project$Model$keep,
			$author$project$Model$BusyGaveUp(c),
			_Utils_update(
				waited,
				{B: 0})) : (_Utils_eq(
			$author$project$Model$askedBy(c),
			$author$project$Model$AskedSince) ? waited : _Utils_update(
			waited,
			{
				bd: _Utils_ap(
					waited.bd,
					_List_fromArray(
						[c]))
			}));
	});
var $author$project$Model$refusedCommandOf = F2(
	function (why, m) {
		var rest = A2(
			$author$project$Model$keep,
			$author$project$Model$Refusal(
				{
					bg: $elm$core$List$head(m.e),
					aY: why
				}),
			_Utils_update(
				m,
				{
					e: A2($elm$core$List$drop, 1, m.e)
				}));
		var _v0 = A2(
			$elm$core$Maybe$map,
			$author$project$Model$askedBy,
			$elm$core$List$head(m.e));
		if (!_v0.$) {
			switch (_v0.a.$) {
				case 1:
					var a = _v0.a.a;
					return _Utils_update(
						rest,
						{
							l: A3(
								$elm$core$Dict$insert,
								$author$project$Addr$key(a),
								why,
								rest.l)
						});
				case 0:
					var _v1 = _v0.a;
					return rest;
				default:
					var _v2 = _v0.a;
					return rest;
			}
		} else {
			return rest;
		}
	});
var $author$project$Model$refusedCommand = F2(
	function (why, m) {
		if ((why === 'busy') && ((!_Utils_eq(
			$author$project$Flow$inFlight(m.c),
			$elm$core$Maybe$Nothing)) && _Utils_eq(
			$author$project$Flow$inFlight(m.c),
			$elm$core$List$head(m.e)))) {
			var _v0 = A2($author$project$Flow$busy, m.t, m.c);
			var flow = _v0.a;
			var gaveUp = _v0.b;
			var m1 = _Utils_update(
				m,
				{
					e: A2($elm$core$List$drop, 1, m.e),
					c: flow
				});
			if (!gaveUp.$) {
				var c = gaveUp.a;
				return A2(
					$author$project$Model$keep,
					$author$project$Model$BusyGaveUp(c),
					m1);
			} else {
				return m1;
			}
		} else {
			if ((why === 'busy') && _Utils_eq(
				A2(
					$elm$core$Maybe$map,
					$author$project$Model$isRead,
					$elm$core$List$head(m.e)),
				$elm$core$Maybe$Just(true))) {
				var _v2 = $elm$core$List$head(m.e);
				if (!_v2.$) {
					var c = _v2.a;
					return A2(
						$author$project$Model$readBusy,
						c,
						_Utils_update(
							m,
							{
								e: A2($elm$core$List$drop, 1, m.e)
							}));
				} else {
					return m;
				}
			} else {
				return A2($author$project$Model$refusedCommandOf, why, m);
			}
		}
	});
var $author$project$Flow$Unmentioned = 1;
var $author$project$Flow$afterReport = function (word) {
	switch (word) {
		case 0:
			return 1;
		case 1:
			return 1;
		default:
			return 2;
	}
};
var $elm$core$Dict$map = F2(
	function (func, dict) {
		if (dict.$ === -2) {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		} else {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				key,
				A2(func, key, value),
				A2($elm$core$Dict$map, func, left),
				A2($elm$core$Dict$map, func, right));
		}
	});
var $author$project$Flow$reported = function (_v0) {
	var f = _v0;
	return _Utils_update(
		f,
		{
			i: A2(
				$elm$core$Dict$map,
				F2(
					function (_v1, was) {
						return _Utils_update(
							was,
							{
								aF: $author$project$Flow$afterReport(was.aF)
							});
					}),
				f.i)
		});
};
var $author$project$Model$Unread = function (a) {
	return {$: 1, a: a};
};
var $elm$core$String$trim = _String_trim;
var $author$project$Model$unread = F2(
	function (raw, m) {
		return ($elm$core$String$trim(raw) === '') ? m : A2(
			$author$project$Model$keep,
			$author$project$Model$Unread(raw),
			m);
	});
var $author$project$Model$lineIn = F3(
	function (raw, l, m) {
		switch (l.$) {
			case 0:
				var a = l.a;
				return _Utils_Tuple2(
					A2($author$project$Model$answer, a, m),
					_List_Nil);
			case 1:
				if (!l.a.$) {
					var g = l.a.a;
					return A3(
						$author$project$Model$ok,
						$elm$core$Maybe$Just(g),
						false,
						A2(
							$author$project$Model$answered,
							function (asked) {
								return _Utils_eq(asked, $author$project$Model$AskedSince);
							},
							_Utils_update(
								m,
								{
									c: $author$project$Flow$reported(m.c),
									B: 0
								})));
				} else {
					var _v1 = l.a;
					return A3(
						$author$project$Model$ok,
						$elm$core$Maybe$Nothing,
						false,
						A2(
							$author$project$Model$answered,
							function (k) {
								return !_Utils_eq(k, $author$project$Model$AskedSince);
							},
							_Utils_update(
								m,
								{B: 0})));
				}
			case 2:
				var g = l.a;
				return A3(
					$author$project$Model$ok,
					$elm$core$Maybe$Just(g),
					true,
					A2(
						$author$project$Model$answered,
						function (k) {
							return _Utils_eq(k, $author$project$Model$AskedSince);
						},
						_Utils_update(
							m,
							{B: 0})));
			case 4:
				var why = l.a;
				var _v2 = m.b;
				switch (_v2.$) {
					case 4:
						return _Utils_Tuple2(
							A2($author$project$Model$refusedCommand, why, m),
							_List_Nil);
					case 0:
						return A2($elm$core$String$startsWith, 'unknown command', why) ? _Utils_Tuple2(
							_Utils_update(
								m,
								{
									f: $elm$core$Maybe$Nothing,
									b: $author$project$Model$Halted(
										$author$project$Model$OldUnit(
											$author$project$Model$AskingVersion($elm$core$Maybe$Nothing)))
								}),
							_List_fromArray(
								[
									$author$project$Model$Say($author$project$Protocol$AskStatus)
								])) : _Utils_Tuple2(
							A2($author$project$Model$connectBusy, why, m),
							_List_Nil);
					case 1:
						return _Utils_Tuple2(
							A2($author$project$Model$connectBusy, why, m),
							_List_Nil);
					case 2:
						return _Utils_Tuple2(
							A2($author$project$Model$refused, why, m),
							_List_Nil);
					case 3:
						return _Utils_Tuple2(
							A2($author$project$Model$connectBusy, why, m),
							_List_Nil);
					default:
						return _Utils_Tuple2(m, _List_Nil);
				}
			case 5:
				var a = l.a;
				var why = l.b;
				var sent = $elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (c) {
							return _Utils_eq(
								$author$project$Model$askedBy(c),
								$author$project$Model$AskedSet(a));
						},
						m.e));
				return _Utils_Tuple2(
					A4(
						$author$project$Model$setRefused,
						sent,
						a,
						why,
						A2(
							$author$project$Model$answered,
							function (k) {
								return _Utils_eq(
									k,
									$author$project$Model$AskedSet(a));
							},
							_Utils_update(
								m,
								{
									c: A2(
										$author$project$Flow$forget,
										A2(
											$author$project$Flow$SetTo,
											a,
											$author$project$Protocol$Num(0)),
										m.c),
									l: A3(
										$elm$core$Dict$insert,
										$author$project$Addr$key(a),
										why,
										m.l)
								}))),
					_List_Nil);
			case 3:
				return _Utils_Tuple2(
					A2(
						$author$project$Model$answered,
						function (k) {
							return !_Utils_eq(k, $author$project$Model$AskedSince);
						},
						m),
					_List_Nil);
			case 6:
				return _Utils_Tuple2(
					_Utils_update(
						m,
						{
							f: $elm$core$Maybe$Nothing,
							b: $author$project$Model$Halted($author$project$Model$TooLarge)
						}),
					_List_Nil);
			default:
				return _Utils_Tuple2(
					A2($author$project$Model$unread, raw, m),
					_List_Nil);
		}
	});
var $elm$core$String$words = _String_words;
var $author$project$Model$line = F3(
	function (raw, l, m) {
		var _v0 = m.b;
		switch (_v0.$) {
			case 5:
				if ((_v0.a.$ === 1) && (!_v0.a.a.$)) {
					var seen = _v0.a.a.a;
					var _v1 = _Utils_Tuple2(
						$elm$core$String$words(raw),
						l);
					_v1$0:
					while (true) {
						switch (_v1.b.$) {
							case 1:
								if ((_v1.a.b && (_v1.a.a === 'firmware')) && _v1.a.b.b) {
									break _v1$0;
								} else {
									return _Utils_Tuple2(
										_Utils_update(
											m,
											{
												b: $author$project$Model$Halted(
													$author$project$Model$OldUnit(
														A2(
															$elm$core$Maybe$withDefault,
															$author$project$Model$NoVersion,
															A2($elm$core$Maybe$map, $author$project$Model$Version, seen))))
											}),
										_List_Nil);
								}
							case 4:
								if ((_v1.a.b && (_v1.a.a === 'firmware')) && _v1.a.b.b) {
									break _v1$0;
								} else {
									return _Utils_Tuple2(
										_Utils_update(
											m,
											{
												b: $author$project$Model$Halted(
													$author$project$Model$OldUnit($author$project$Model$NoVersion))
											}),
										_List_Nil);
								}
							default:
								if ((_v1.a.b && (_v1.a.a === 'firmware')) && _v1.a.b.b) {
									break _v1$0;
								} else {
									return _Utils_Tuple2(m, _List_Nil);
								}
						}
					}
					var _v2 = _v1.a;
					var _v3 = _v2.b;
					var v = _v3.a;
					return _Utils_Tuple2(
						_Utils_update(
							m,
							{
								b: $author$project$Model$Halted(
									$author$project$Model$OldUnit(
										$author$project$Model$AskingVersion(
											$elm$core$Maybe$Just(v))))
							}),
						_List_Nil);
				} else {
					switch (l.$) {
						case 4:
							var why = l.a;
							return _Utils_Tuple2(
								A2(
									$author$project$Model$keep,
									$author$project$Model$Refusal(
										{bg: $elm$core$Maybe$Nothing, aY: why}),
									m),
								_List_Nil);
						case 7:
							return _Utils_Tuple2(
								A2($author$project$Model$unread, raw, m),
								_List_Nil);
						case 0:
							return _Utils_Tuple2(m, _List_Nil);
						case 1:
							return _Utils_Tuple2(m, _List_Nil);
						case 2:
							return _Utils_Tuple2(m, _List_Nil);
						case 3:
							return _Utils_Tuple2(m, _List_Nil);
						case 5:
							var a = l.a;
							var why = l.b;
							return _Utils_Tuple2(
								A4($author$project$Model$setRefused, $elm$core$Maybe$Nothing, a, why, m),
								_List_Nil);
						default:
							return _Utils_Tuple2(m, _List_Nil);
					}
				}
			case 0:
				return A3($author$project$Model$lineIn, raw, l, m);
			case 1:
				return A3($author$project$Model$lineIn, raw, l, m);
			case 2:
				return A3($author$project$Model$lineIn, raw, l, m);
			case 3:
				var s = _v0.a;
				switch (l.$) {
					case 0:
						return A3(
							$author$project$Model$lineIn,
							raw,
							l,
							_Utils_update(
								m,
								{
									aP: A2($elm$core$List$cons, raw, m.aP)
								}));
					case 7:
						return ($elm$core$String$trim(raw) === '') ? _Utils_Tuple2(m, _List_Nil) : _Utils_Tuple2(
							_Utils_update(
								m,
								{
									f: $elm$core$Maybe$Nothing,
									b: $author$project$Model$Halted(
										A2(
											$author$project$Model$BadSchema,
											s,
											$author$project$Model$Unreadable(raw)))
								}),
							_List_Nil);
					case 1:
						return A3($author$project$Model$lineIn, raw, l, m);
					case 2:
						return A3($author$project$Model$lineIn, raw, l, m);
					case 3:
						return A3($author$project$Model$lineIn, raw, l, m);
					case 4:
						return A3($author$project$Model$lineIn, raw, l, m);
					case 5:
						return A3($author$project$Model$lineIn, raw, l, m);
					default:
						return A3($author$project$Model$lineIn, raw, l, m);
				}
			default:
				return A3($author$project$Model$lineIn, raw, l, m);
		}
	});
var $author$project$Protocol$MapCmd = function (a) {
	return {$: 13, a: a};
};
var $author$project$Model$projectCommand = F2(
	function (c, m) {
		return _Utils_eq(m.b, $author$project$Model$Following) ? _Utils_Tuple2(
			m,
			_List_fromArray(
				[
					$author$project$Model$Say(c)
				])) : _Utils_Tuple2(m, _List_Nil);
	});
var $author$project$Model$mapCommand = F2(
	function (c, m) {
		var names = function () {
			switch (c.$) {
				case 0:
					return true;
				case 8:
					return true;
				case 1:
					return false;
				case 2:
					return false;
				case 3:
					return false;
				case 4:
					return false;
				case 5:
					return false;
				case 6:
					return false;
				case 7:
					return false;
				default:
					return false;
			}
		}();
		return (names && (!$author$project$Model$takesEdits(m))) ? _Utils_Tuple2(m, _List_Nil) : A2(
			$author$project$Model$projectCommand,
			$author$project$Protocol$MapCmd(c),
			m);
	});
var $elm$core$List$append = F2(
	function (xs, ys) {
		if (!ys.b) {
			return xs;
		} else {
			return A3($elm$core$List$foldr, $elm$core$List$cons, ys, xs);
		}
	});
var $elm$core$List$concat = function (lists) {
	return A3($elm$core$List$foldr, $elm$core$List$append, _List_Nil, lists);
};
var $elm$core$List$concatMap = F2(
	function (f, list) {
		return $elm$core$List$concat(
			A2($elm$core$List$map, f, list));
	});
var $author$project$Schema$panelShown = F2(
	function (variants, pn) {
		var _v0 = pn.e2;
		if (_v0.$ === 1) {
			return true;
		} else {
			var v = _v0.a;
			return _Utils_eq(
				A2($elm$core$Dict$get, pn.a6, variants),
				$elm$core$Maybe$Just(v));
		}
	});
var $author$project$Schema$paramIn = F3(
	function (variants, a, _v0) {
		var s = _v0;
		var shown = $author$project$Schema$panelShown(variants);
		var key = $author$project$Addr$key(a);
		var mine = function (pn) {
			return A2(
				$elm$core$Maybe$map,
				function (p) {
					return _Utils_Tuple2(
						!_Utils_eq(pn.e2, $elm$core$Maybe$Nothing),
						p);
				},
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (p) {
							return _Utils_eq(
								$author$project$Addr$key(p.cQ),
								key);
						},
						pn.gf)));
		};
		var found = A2(
			$elm$core$List$concatMap,
			function (pg) {
				return A2(
					$elm$core$List$filterMap,
					mine,
					A2($elm$core$List$filter, shown, pg.ge));
			},
			s.aj);
		var specific = $elm$core$List$head(
			A2($elm$core$List$filter, $elm$core$Tuple$first, found));
		if (!specific.$) {
			var _v2 = specific.a;
			var p = _v2.b;
			return $elm$core$Maybe$Just(p);
		} else {
			if (found.b) {
				var _v4 = found.a;
				var p = _v4.b;
				return $elm$core$Maybe$Just(p);
			} else {
				return A2($elm$core$Dict$get, key, s.fS);
			}
		}
	});
var $author$project$Schema$optionName = F4(
	function (variants, a, i, sch) {
		return A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$second,
			A2(
				$elm$core$Maybe$andThen,
				function (p) {
					return $elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (_v0) {
								var k = _v0.a;
								return _Utils_eq(k, i);
							},
							p.bJ));
				},
				A3($author$project$Schema$paramIn, variants, a, sch)));
	});
var $author$project$Protocol$Answer = function (a) {
	return {$: 0, a: a};
};
var $author$project$Protocol$Err_ = function (a) {
	return {$: 4, a: a};
};
var $author$project$Protocol$OkMore = function (a) {
	return {$: 2, a: a};
};
var $author$project$Protocol$Ok_ = function (a) {
	return {$: 1, a: a};
};
var $author$project$Protocol$Queued = {$: 3};
var $author$project$Protocol$SinceTooLarge = {$: 6};
var $author$project$Protocol$Unknown = {$: 7};
var $author$project$Protocol$Act = function (a) {
	return {$: 40, a: a};
};
var $author$project$Protocol$AmountRange = F2(
	function (a, b) {
		return {$: 10, a: a, b: b};
	});
var $author$project$Protocol$Armed = function (a) {
	return {$: 1, a: a};
};
var $author$project$Protocol$CcsAre = function (a) {
	return {$: 31, a: a};
};
var $author$project$Protocol$ChordIs = F2(
	function (a, b) {
		return {$: 44, a: a, b: b};
	});
var $author$project$Protocol$Col = function (a) {
	return {$: 9, a: a};
};
var $author$project$Protocol$Crumb = function (a) {
	return {$: 21, a: a};
};
var $author$project$Protocol$Dests = function (a) {
	return {$: 11, a: a};
};
var $author$project$Protocol$Dimmed = function (a) {
	return {$: 16, a: a};
};
var $author$project$Protocol$EngineIs = F2(
	function (a, b) {
		return {$: 25, a: a, b: b};
	});
var $author$project$Protocol$InputIs = function (a) {
	return {$: 29, a: a};
};
var $author$project$Protocol$KindIs = function (a) {
	return {$: 30, a: a};
};
var $author$project$Protocol$LearnIs = function (a) {
	return {$: 38, a: a};
};
var $author$project$Protocol$MapFileIs = function (a) {
	return {$: 39, a: a};
};
var $author$project$Protocol$MapRowsAre = function (a) {
	return {$: 35, a: a};
};
var $author$project$Protocol$MixerIs = {$: 18};
var $author$project$Protocol$MsbsAre = function (a) {
	return {$: 32, a: a};
};
var $author$project$Protocol$NotLearning = {$: 0};
var $author$project$Protocol$Opt = function (a) {
	return {$: 5, a: a};
};
var $author$project$Protocol$OrbitIs = {$: 41};
var $author$project$Protocol$Page = function (a) {
	return {$: 2, a: a};
};
var $author$project$Protocol$Panel = function (a) {
	return {$: 3, a: a};
};
var $author$project$Protocol$PartIs = F2(
	function (a, b) {
		return {$: 17, a: a, b: b};
	});
var $author$project$Protocol$Pointing = {$: 3};
var $author$project$Protocol$PoolIs = F2(
	function (a, b) {
		return {$: 47, a: a, b: b};
	});
var $author$project$Protocol$Proj = function (a) {
	return {$: 28, a: a};
};
var $author$project$Protocol$ProjectIs = function (a) {
	return {$: 23, a: a};
};
var $author$project$Protocol$ProjectsIs = function (a) {
	return {$: 27, a: a};
};
var $author$project$Protocol$Refused = F2(
	function (a, b) {
		return {$: 19, a: a, b: b};
	});
var $author$project$Protocol$RefusedMore = function (a) {
	return {$: 20, a: a};
};
var $author$project$Protocol$Route = function (a) {
	return {$: 6, a: a};
};
var $author$project$Protocol$RouteIs = function (a) {
	return {$: 13, a: a};
};
var $author$project$Protocol$RoutesIs = {$: 12};
var $author$project$Protocol$RowsAre = function (a) {
	return {$: 34, a: a};
};
var $author$project$Protocol$ScaleIs = function (a) {
	return {$: 45, a: a};
};
var $author$project$Protocol$SchemaIs = function (a) {
	return {$: 1, a: a};
};
var $author$project$Protocol$Sensing = function (a) {
	return {$: 2, a: a};
};
var $author$project$Protocol$SettingsIs = {$: 22};
var $author$project$Protocol$SlotIs = function (a) {
	return {$: 43, a: a};
};
var $author$project$Protocol$SongIs = function (a) {
	return {$: 42, a: a};
};
var $author$project$Protocol$SoundIs = function (a) {
	return {$: 24, a: a};
};
var $author$project$Protocol$Source = function (a) {
	return {$: 7, a: a};
};
var $author$project$Protocol$SpanIs = F2(
	function (a, b) {
		return {$: 33, a: a, b: b};
	});
var $author$project$Protocol$Src = function (a) {
	return {$: 8, a: a};
};
var $author$project$Protocol$StepIs = F3(
	function (a, b, c) {
		return {$: 46, a: a, b: b, c: c};
	});
var $author$project$Protocol$ToastIs = function (a) {
	return {$: 26, a: a};
};
var $author$project$Protocol$Unroute = function (a) {
	return {$: 14, a: a};
};
var $author$project$Protocol$Val = function (a) {
	return {$: 15, a: a};
};
var $author$project$Protocol$ActClear = 10;
var $author$project$Protocol$ActCursor = 6;
var $author$project$Protocol$ActDegree = 4;
var $author$project$Protocol$ActLearn = 9;
var $author$project$Protocol$ActNote = 8;
var $author$project$Protocol$ActPlay = 5;
var $author$project$Protocol$ActRing = 0;
var $author$project$Protocol$ActSave = 2;
var $author$project$Protocol$ActScene = 1;
var $author$project$Protocol$ActSet = 7;
var $author$project$Protocol$ActSwitch = 3;
var $author$project$Protocol$actCellOf = function (s) {
	switch (s) {
		case 'RING':
			return $elm$core$Maybe$Just(0);
		case 'SCENE':
			return $elm$core$Maybe$Just(1);
		case 'SAVE':
			return $elm$core$Maybe$Just(2);
		case 'SWITCH':
			return $elm$core$Maybe$Just(3);
		case 'DEGREE':
			return $elm$core$Maybe$Just(4);
		case 'PLAY':
			return $elm$core$Maybe$Just(5);
		case 'CURSOR':
			return $elm$core$Maybe$Just(6);
		case 'SET':
			return $elm$core$Maybe$Just(7);
		case 'NOTE':
			return $elm$core$Maybe$Just(8);
		case 'LEARN':
			return $elm$core$Maybe$Just(9);
		case 'CLEAR':
			return $elm$core$Maybe$Just(10);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$addrOrNone = function (s) {
	return (s === '-') ? $elm$core$Maybe$Just($elm$core$Maybe$Nothing) : A2(
		$elm$core$Maybe$map,
		$elm$core$Maybe$Just,
		$author$project$Addr$fromWire(s));
};
var $elm$core$Basics$always = F2(
	function (a, _v0) {
		return a;
	});
var $author$project$Protocol$Cell = $elm$core$Basics$identity;
var $author$project$Protocol$cell = function (s) {
	return A2(
		$elm$core$Maybe$map,
		$elm$core$Basics$identity,
		$author$project$Protocol$word(s));
};
var $author$project$Protocol$ClockExt = 1;
var $author$project$Protocol$ClockInt = 0;
var $author$project$Protocol$clockOf = function (s) {
	switch (s) {
		case 'INT':
			return $elm$core$Maybe$Just(0);
		case 'EXT':
			return $elm$core$Maybe$Just(1);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$ControlNo = $elm$core$Basics$identity;
var $author$project$Protocol$controlNo = function (n) {
	return ((n >= 0) && (n <= 127)) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$Degree = $elm$core$Basics$identity;
var $author$project$Protocol$within = F4(
	function (lo, hi, make, n) {
		return ((_Utils_cmp(n, lo) > -1) && (_Utils_cmp(n, hi) < 1)) ? $elm$core$Maybe$Just(
			make(n)) : $elm$core$Maybe$Nothing;
	});
var $author$project$Protocol$degree = A3($author$project$Protocol$within, 1, 12, $elm$core$Basics$identity);
var $author$project$Protocol$Clean = 0;
var $author$project$Protocol$Edited = 1;
var $author$project$Protocol$editsOf = function (s) {
	switch (s) {
		case 'clean':
			return $elm$core$Maybe$Just(0);
		case 'edited':
			return $elm$core$Maybe$Just(1);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$NoSuchEngine = function (a) {
	return {$: 1, a: a};
};
var $author$project$Unit$Algo = 0;
var $author$project$Unit$Drum = 4;
var $author$project$Unit$Modal = 1;
var $author$project$Unit$Tape = 3;
var $author$project$Unit$Va = 2;
var $author$project$Unit$allEngines = _List_fromArray(
	[0, 1, 2, 3, 4]);
var $author$project$Unit$engineFromName = function (s) {
	return $elm$core$List$head(
		A2(
			$elm$core$List$filter,
			function (e) {
				return _Utils_eq(
					$author$project$Unit$engineName(e),
					s);
			},
			$author$project$Unit$allEngines));
};
var $elm$core$Result$fromMaybe = F2(
	function (err, maybe) {
		if (!maybe.$) {
			var v = maybe.a;
			return $elm$core$Result$Ok(v);
		} else {
			return $elm$core$Result$Err(err);
		}
	});
var $author$project$Protocol$engineOf = function (e) {
	return A2(
		$elm$core$Result$fromMaybe,
		$author$project$Protocol$NoSuchEngine(e),
		$author$project$Unit$engineFromName(e));
};
var $author$project$Protocol$Faulty = function (a) {
	return {$: 48, a: a};
};
var $author$project$Protocol$faulty = function (r) {
	if (!r.$) {
		var a = r.a;
		return a;
	} else {
		var f = r.a;
		return $author$project$Protocol$Faulty(f);
	}
};
var $author$project$Protocol$FileId = function (a) {
	return {$: 0, a: a};
};
var $author$project$Protocol$NewProject = {$: 1};
var $author$project$Protocol$nat = function (s) {
	return ((s !== '') && A2($elm$core$String$all, $elm$core$Char$isDigit, s)) ? $elm$core$String$toInt(s) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$ProjectId = $elm$core$Basics$identity;
var $author$project$Protocol$projectId = function (n) {
	return (n >= 1) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$fileOf = function (s) {
	return (s === 'new') ? $elm$core$Maybe$Just($author$project$Protocol$NewProject) : A2(
		$elm$core$Maybe$map,
		$author$project$Protocol$FileId,
		A2(
			$elm$core$Maybe$andThen,
			$author$project$Protocol$projectId,
			$author$project$Protocol$nat(s)));
};
var $author$project$Protocol$flagsOf = function (s) {
	switch (s) {
		case '-':
			return $elm$core$Maybe$Just(
				{bE: false, bG: false});
		case 'm':
			return $elm$core$Maybe$Just(
				{bE: true, bG: false});
		case 'd':
			return $elm$core$Maybe$Just(
				{bE: false, bG: true});
		case 'md':
			return $elm$core$Maybe$Just(
				{bE: true, bG: true});
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$FormCc = 0;
var $author$project$Protocol$FormCc14 = 1;
var $author$project$Protocol$FormNrpn = 2;
var $author$project$Protocol$FormPress = 3;
var $author$project$Protocol$FormSysex = 4;
var $author$project$Protocol$formOf = function (s) {
	switch (s) {
		case 'CC':
			return $elm$core$Maybe$Just(0);
		case 'CC14':
			return $elm$core$Maybe$Just(1);
		case 'NRPN':
			return $elm$core$Maybe$Just(2);
		case 'PRESS':
			return $elm$core$Maybe$Just(3);
		case 'SYSEX':
			return $elm$core$Maybe$Just(4);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Hash$digit = function (c) {
	return $elm$core$Char$isDigit(c) ? $elm$core$Maybe$Just(
		$elm$core$Char$toCode(c) - 48) : (((c >= 'a') && (c <= 'f')) ? $elm$core$Maybe$Just(
		$elm$core$Char$toCode(c) - 87) : $elm$core$Maybe$Nothing);
};
var $author$project$Hash$limb = A2(
	$elm$core$String$foldl,
	F2(
		function (c, acc) {
			return A3(
				$elm$core$Maybe$map2,
				F2(
					function (n, d) {
						return (n * 16) + d;
					}),
				acc,
				$author$project$Hash$digit(c));
		}),
	$elm$core$Maybe$Just(0));
var $elm$core$Maybe$map4 = F5(
	function (func, ma, mb, mc, md) {
		if (ma.$ === 1) {
			return $elm$core$Maybe$Nothing;
		} else {
			var a = ma.a;
			if (mb.$ === 1) {
				return $elm$core$Maybe$Nothing;
			} else {
				var b = mb.a;
				if (mc.$ === 1) {
					return $elm$core$Maybe$Nothing;
				} else {
					var c = mc.a;
					if (md.$ === 1) {
						return $elm$core$Maybe$Nothing;
					} else {
						var d = md.a;
						return $elm$core$Maybe$Just(
							A4(func, a, b, c, d));
					}
				}
			}
		}
	});
var $author$project$Hash$fromHex = function (s) {
	return ($elm$core$String$length(s) === 16) ? A5(
		$elm$core$Maybe$map4,
		$author$project$Hash$Hash,
		$author$project$Hash$limb(
			A3($elm$core$String$slice, 0, 4, s)),
		$author$project$Hash$limb(
			A3($elm$core$String$slice, 4, 8, s)),
		$author$project$Hash$limb(
			A3($elm$core$String$slice, 8, 12, s)),
		$author$project$Hash$limb(
			A3($elm$core$String$slice, 12, 16, s))) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$Generation = $elm$core$Basics$identity;
var $author$project$Protocol$generationOf = function (s) {
	return (s === '-') ? $elm$core$Maybe$Just($elm$core$Maybe$Nothing) : A2(
		$elm$core$Maybe$map,
		A2($elm$core$Basics$composeR, $elm$core$Basics$identity, $elm$core$Maybe$Just),
		$author$project$Protocol$nat(s));
};
var $author$project$Protocol$FileBad = 1;
var $author$project$Protocol$FileNewer = 2;
var $author$project$Protocol$FileOk = 0;
var $author$project$Protocol$healthOf = function (s) {
	switch (s) {
		case 'ok':
			return $elm$core$Maybe$Just(0);
		case 'bad':
			return $elm$core$Maybe$Just(1);
		case 'newer':
			return $elm$core$Maybe$Just(2);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$HelloIs = function (a) {
	return {$: 0, a: a};
};
var $author$project$Protocol$Speaks = function (a) {
	return {$: 0, a: a};
};
var $author$project$Protocol$TooNew = function (a) {
	return {$: 1, a: a};
};
var $author$project$Protocol$TooOld = function (a) {
	return {$: 2, a: a};
};
var $elm$core$Result$map2 = F3(
	function (func, ra, rb) {
		if (ra.$ === 1) {
			var x = ra.a;
			return $elm$core$Result$Err(x);
		} else {
			var a = ra.a;
			if (rb.$ === 1) {
				var x = rb.a;
				return $elm$core$Result$Err(x);
			} else {
				var b = rb.a;
				return $elm$core$Result$Ok(
					A2(func, a, b));
			}
		}
	});
var $author$project$Protocol$NoSuchPart = function (a) {
	return {$: 0, a: a};
};
var $author$project$Unit$P1 = 0;
var $author$project$Unit$P2 = 1;
var $author$project$Unit$P3 = 2;
var $author$project$Unit$P4 = 3;
var $author$project$Unit$P5 = 4;
var $author$project$Unit$P6 = 5;
var $author$project$Unit$allParts = _List_fromArray(
	[0, 1, 2, 3, 4, 5]);
var $author$project$Unit$partFromInt = function (n) {
	return $elm$core$List$head(
		A2(
			$elm$core$List$filter,
			function (p) {
				return _Utils_eq(
					$author$project$Unit$partNumber(p),
					n);
			},
			$author$project$Unit$allParts));
};
var $author$project$Protocol$partOf = function (n) {
	return A2(
		$elm$core$Result$fromMaybe,
		$author$project$Protocol$NoSuchPart(n),
		A2(
			$elm$core$Maybe$andThen,
			$author$project$Unit$partFromInt,
			$author$project$Protocol$nat(n)));
};
var $author$project$Protocol$hello = F4(
	function (pr, build, n, engine) {
		return (_Utils_cmp(pr, $author$project$Protocol$supported) > 0) ? $author$project$Protocol$HelloIs(
			$author$project$Protocol$TooNew(pr)) : ((_Utils_cmp(pr, $author$project$Protocol$supported) < 0) ? $author$project$Protocol$HelloIs(
			$author$project$Protocol$TooOld(pr)) : $author$project$Protocol$faulty(
			A3(
				$elm$core$Result$map2,
				F2(
					function (p, e) {
						return $author$project$Protocol$HelloIs(
							$author$project$Protocol$Speaks(
								{fk: build, o: e, ez: p}));
					}),
				$author$project$Protocol$partOf(n),
				$author$project$Protocol$engineOf(engine))));
	});
var $author$project$Protocol$int = function (s) {
	var _v0 = $elm$core$String$uncons(s);
	if (!_v0.$) {
		switch (_v0.a.a) {
			case '-':
				var _v1 = _v0.a;
				var rest = _v1.b;
				return A2(
					$elm$core$Maybe$map,
					$elm$core$Basics$negate,
					$author$project$Protocol$nat(rest));
			case '+':
				var _v2 = _v0.a;
				var rest = _v2.b;
				return $author$project$Protocol$nat(rest);
			default:
				return $author$project$Protocol$nat(s);
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$Result$map = F2(
	function (func, ra) {
		if (!ra.$) {
			var a = ra.a;
			return $elm$core$Result$Ok(
				func(a));
		} else {
			var e = ra.a;
			return $elm$core$Result$Err(e);
		}
	});
var $elm$core$Maybe$map3 = F4(
	function (func, ma, mb, mc) {
		if (ma.$ === 1) {
			return $elm$core$Maybe$Nothing;
		} else {
			var a = ma.a;
			if (mb.$ === 1) {
				return $elm$core$Maybe$Nothing;
			} else {
				var b = mb.a;
				if (mc.$ === 1) {
					return $elm$core$Maybe$Nothing;
				} else {
					var c = mc.a;
					return $elm$core$Maybe$Just(
						A3(func, a, b, c));
				}
			}
		}
	});
var $author$project$Protocol$MapIs = function (a) {
	return {$: 36, a: a};
};
var $author$project$Protocol$Off = 1;
var $author$project$Protocol$On = 0;
var $author$project$Protocol$onOffOf = function (s) {
	switch (s) {
		case 'on':
			return $elm$core$Maybe$Just(0);
		case 'off':
			return $elm$core$Maybe$Just(1);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$mapHeader = F3(
	function (n, name, k) {
		return A3(
			$elm$core$Maybe$map2,
			F2(
				function (pt, kp) {
					return $author$project$Protocol$MapIs(
						{fV: kp, a6: name, ez: pt});
				}),
			A2(
				$elm$core$Maybe$andThen,
				$author$project$Unit$partFromInt,
				$author$project$Protocol$nat(n)),
			$author$project$Protocol$onOffOf(k));
	});
var $author$project$Protocol$BinaryOffset = 4;
var $author$project$Protocol$IncDec = 7;
var $author$project$Protocol$Jump = 0;
var $author$project$Protocol$Momentary = 8;
var $author$project$Protocol$Pickup = 1;
var $author$project$Protocol$ScaleTo = 2;
var $author$project$Protocol$SignedBit = 5;
var $author$project$Protocol$SignedBit2 = 6;
var $author$project$Protocol$ToggleButton = 9;
var $author$project$Protocol$TwosComp = 3;
var $author$project$Protocol$mapKindOf = function (s) {
	switch (s) {
		case 'JUMP':
			return $elm$core$Maybe$Just(0);
		case 'PICKUP':
			return $elm$core$Maybe$Just(1);
		case 'SCALE':
			return $elm$core$Maybe$Just(2);
		case 'TWOS-COMP':
			return $elm$core$Maybe$Just(3);
		case 'OFFSET':
			return $elm$core$Maybe$Just(4);
		case 'SIGNED':
			return $elm$core$Maybe$Just(5);
		case 'SIGNED-2':
			return $elm$core$Maybe$Just(6);
		case 'INC-DEC':
			return $elm$core$Maybe$Just(7);
		case 'MOMENTARY':
			return $elm$core$Maybe$Just(8);
		case 'TOGGLE':
			return $elm$core$Maybe$Just(9);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$Msb = $elm$core$Basics$identity;
var $author$project$Protocol$msb = function (n) {
	return ((n >= 1) && ((n <= 31) && (n !== 6))) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$Note = $elm$core$Basics$identity;
var $author$project$Protocol$note = A3($author$project$Protocol$within, 0, 127, $elm$core$Basics$identity);
var $author$project$Protocol$NotePool = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Protocol$notePool = function (ns) {
	if (ns.b) {
		var first = ns.a;
		var rest = ns.b;
		return ($elm$core$List$length(rest) < 8) ? $elm$core$Maybe$Just(
			A2($author$project$Protocol$NotePool, first, rest)) : $elm$core$Maybe$Nothing;
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$String$toFloat = _String_toFloat;
var $author$project$Protocol$num = function (s) {
	var body = (A2($elm$core$String$startsWith, '-', s) || A2($elm$core$String$startsWith, '+', s)) ? A2($elm$core$String$dropLeft, 1, s) : s;
	return ((body !== '') && A2(
		$elm$core$String$all,
		function (c) {
			return $elm$core$Char$isDigit(c) || (c === '.');
		},
		body)) ? $elm$core$String$toFloat(s) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$number = function (make) {
	return A2(
		$elm$core$Basics$composeR,
		$author$project$Protocol$nat,
		$elm$core$Maybe$andThen(make));
};
var $author$project$Protocol$OptIndex = $elm$core$Basics$identity;
var $author$project$Protocol$optIndex = function (i) {
	return (i >= 0) ? $elm$core$Maybe$Just(i) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$PageLabel = $elm$core$Basics$identity;
var $author$project$Protocol$pageLabelFrom = function (s) {
	return A2(
		$elm$core$Maybe$map,
		$elm$core$Basics$identity,
		$author$project$Protocol$word(s));
};
var $author$project$Protocol$Param = function (a) {
	return {$: 4, a: a};
};
var $author$project$Protocol$Choice = 2;
var $author$project$Protocol$Cont = 0;
var $author$project$Protocol$Stepped = 1;
var $author$project$Protocol$Toggle = 3;
var $author$project$Protocol$kindOf = function (s) {
	switch (s) {
		case 'cont':
			return $elm$core$Maybe$Just(0);
		case 'stepped':
			return $elm$core$Maybe$Just(1);
		case 'choice':
			return $elm$core$Maybe$Just(2);
		case 'toggle':
			return $elm$core$Maybe$Just(3);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$Maybe$map5 = F6(
	function (func, ma, mb, mc, md, me) {
		if (ma.$ === 1) {
			return $elm$core$Maybe$Nothing;
		} else {
			var a = ma.a;
			if (mb.$ === 1) {
				return $elm$core$Maybe$Nothing;
			} else {
				var b = mb.a;
				if (mc.$ === 1) {
					return $elm$core$Maybe$Nothing;
				} else {
					var c = mc.a;
					if (md.$ === 1) {
						return $elm$core$Maybe$Nothing;
					} else {
						var d = md.a;
						if (me.$ === 1) {
							return $elm$core$Maybe$Nothing;
						} else {
							var e = me.a;
							return $elm$core$Maybe$Just(
								A5(func, a, b, c, d, e));
						}
					}
				}
			}
		}
	});
var $author$project$Protocol$param = F7(
	function (a, label, kind, scale, flags, _v0, _v1) {
		var lo = _v0.a;
		var hi = _v0.b;
		var step = _v1.a;
		var def = _v1.b;
		return A6(
			$elm$core$Maybe$map5,
			F5(
				function (_v2, l, h, s, d) {
					var x = _v2.a;
					var k = _v2.b;
					return $author$project$Protocol$Param(
						{cQ: x, ft: d, fI: flags, db: k, ek: label, de: h, dj: l, cB: scale, gs: s});
				}),
			A3(
				$elm$core$Maybe$map2,
				$elm$core$Tuple$pair,
				$author$project$Addr$fromWire(a),
				$author$project$Protocol$kindOf(kind)),
			$author$project$Protocol$num(lo),
			$author$project$Protocol$num(hi),
			$author$project$Protocol$num(step),
			$author$project$Protocol$num(def));
	});
var $author$project$Protocol$SpanPlace = $elm$core$Basics$identity;
var $author$project$Protocol$spanPlace = function (n) {
	return ((n >= 0) && (n <= 255)) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$place = A2(
	$elm$core$Basics$composeR,
	$author$project$Protocol$nat,
	$elm$core$Maybe$andThen($author$project$Protocol$spanPlace));
var $author$project$Protocol$Playing = 0;
var $author$project$Protocol$Stopped = 1;
var $author$project$Protocol$playbackOf = function (s) {
	switch (s) {
		case 'playing':
			return $elm$core$Maybe$Just(0);
		case 'stopped':
			return $elm$core$Maybe$Just(1);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$Rev = $elm$core$Basics$identity;
var $author$project$Protocol$rev = A3($author$project$Protocol$within, 0, 4294967295, $elm$core$Basics$identity);
var $author$project$Protocol$RingNo = $elm$core$Basics$identity;
var $author$project$Protocol$ringNo = A3($author$project$Protocol$within, 1, 5, $elm$core$Basics$identity);
var $author$project$Protocol$KnobKeybd = 1;
var $author$project$Protocol$KnobRoute = 0;
var $author$project$Protocol$routeKind = function (s) {
	switch (s) {
		case 'route':
			return $elm$core$Maybe$Just(0);
		case 'keybd':
			return $elm$core$Maybe$Just(1);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$RowIs = function (a) {
	return {$: 37, a: a};
};
var $author$project$Protocol$InSysex = {$: 4};
var $author$project$Protocol$NrpnNo = $elm$core$Basics$identity;
var $author$project$Protocol$nrpnNo = function (n) {
	return ((n >= 0) && (n <= 16383)) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$inputOf = function (s) {
	return (s === 'PRESS') ? $elm$core$Maybe$Just($author$project$Protocol$InPress) : ((s === 'SYSEX') ? $elm$core$Maybe$Just($author$project$Protocol$InSysex) : (A2($elm$core$String$startsWith, 'CC14:', s) ? A2(
		$elm$core$Maybe$map,
		$author$project$Protocol$InCc14,
		A2(
			$elm$core$Maybe$andThen,
			$author$project$Protocol$msb,
			$author$project$Protocol$nat(
				A2($elm$core$String$dropLeft, 5, s)))) : (A2($elm$core$String$startsWith, 'NRPN:', s) ? A2(
		$elm$core$Maybe$map,
		$author$project$Protocol$InNrpn,
		A2(
			$elm$core$Maybe$andThen,
			$author$project$Protocol$nrpnNo,
			$author$project$Protocol$nat(
				A2($elm$core$String$dropLeft, 5, s)))) : (A2($elm$core$String$startsWith, 'CC', s) ? A2(
		$elm$core$Maybe$map,
		$author$project$Protocol$InCc,
		A2(
			$elm$core$Maybe$andThen,
			$author$project$Protocol$controlNo,
			$author$project$Protocol$nat(
				A2($elm$core$String$dropLeft, 2, s)))) : $elm$core$Maybe$Nothing))));
};
var $author$project$Protocol$MapFileRow = function (a) {
	return {$: 1, a: a};
};
var $author$project$Protocol$SoundRow = function (a) {
	return {$: 0, a: a};
};
var $author$project$Protocol$RowIndex = $elm$core$Basics$identity;
var $author$project$Protocol$rowIndex = function (n) {
	return (n >= 1) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$rowOf = function (s) {
	var _v0 = $elm$core$String$uncons(s);
	if (!_v0.$) {
		switch (_v0.a.a) {
			case 'S':
				var _v1 = _v0.a;
				var i = _v1.b;
				return A2(
					$elm$core$Maybe$map,
					$author$project$Protocol$SoundRow,
					A2(
						$elm$core$Maybe$andThen,
						$author$project$Protocol$rowIndex,
						$author$project$Protocol$nat(i)));
			case 'M':
				var _v2 = _v0.a;
				var i = _v2.b;
				return A2(
					$elm$core$Maybe$map,
					$author$project$Protocol$MapFileRow,
					A2(
						$elm$core$Maybe$andThen,
						$author$project$Protocol$rowIndex,
						$author$project$Protocol$nat(i)));
			default:
				return $elm$core$Maybe$Nothing;
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$Dead = 1;
var $author$project$Protocol$Live = 0;
var $author$project$Protocol$Shadowed = 2;
var $author$project$Protocol$rowStatusOf = function (s) {
	switch (s) {
		case 'live':
			return $elm$core$Maybe$Just(0);
		case 'dead':
			return $elm$core$Maybe$Just(1);
		case 'shadowed':
			return $elm$core$Maybe$Just(2);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$statusFits = F2(
	function (rw, st) {
		if (!rw.$) {
			return st !== 2;
		} else {
			return true;
		}
	});
var $author$project$Protocol$rowLine = F7(
	function (r, input, kind, a, _v0, echo, status) {
		var lo = _v0.a;
		var hi = _v0.b;
		return A5(
			$elm$core$Maybe$map4,
			F4(
				function (_v1, inp, _v2, _v3) {
					var rw = _v1.a;
					var st = _v1.b;
					var k = _v2.a;
					var x = _v2.b;
					var mn = _v3.a;
					var mx = _v3.b;
					var e = _v3.c;
					return $author$project$Protocol$RowIs(
						{cQ: x, c0: e, c9: inp, db: k, de: mx, dj: mn, go: rw, bX: st});
				}),
			A2(
				$elm$core$Maybe$andThen,
				function (_v4) {
					var rw = _v4.a;
					var st = _v4.b;
					return A2($author$project$Protocol$statusFits, rw, st) ? $elm$core$Maybe$Just(
						_Utils_Tuple2(rw, st)) : $elm$core$Maybe$Nothing;
				},
				A3(
					$elm$core$Maybe$map2,
					$elm$core$Tuple$pair,
					$author$project$Protocol$rowOf(r),
					$author$project$Protocol$rowStatusOf(status))),
			$author$project$Protocol$inputOf(input),
			A3(
				$elm$core$Maybe$map2,
				$elm$core$Tuple$pair,
				$author$project$Protocol$mapKindOf(kind),
				$author$project$Protocol$addrOrNone(a)),
			A4(
				$elm$core$Maybe$map3,
				F3(
					function (mn, mx, e) {
						return _Utils_Tuple3(mn, mx, e);
					}),
				$author$project$Protocol$place(lo),
				$author$project$Protocol$place(hi),
				$author$project$Protocol$onOffOf(echo)));
	});
var $author$project$Protocol$ScaleMask = $elm$core$Basics$identity;
var $elm$core$Basics$modBy = _Basics_modBy;
var $author$project$Protocol$scaleMask = function (n) {
	return ((n >= 1) && ((n <= 4095) && (A2($elm$core$Basics$modBy, 2, n) === 1))) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$Linear = 0;
var $author$project$Protocol$Octaves = 1;
var $author$project$Protocol$scaleOf = function (s) {
	switch (s) {
		case 'lin':
			return $elm$core$Maybe$Just(0);
		case 'oct':
			return $elm$core$Maybe$Just(1);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$SceneNo = $elm$core$Basics$identity;
var $author$project$Protocol$sceneNo = A3($author$project$Protocol$within, 1, 8, $elm$core$Basics$identity);
var $author$project$Protocol$sceneOrNone = function (s) {
	return (s === '-') ? $elm$core$Maybe$Just($elm$core$Maybe$Nothing) : A2(
		$elm$core$Maybe$map,
		$elm$core$Maybe$Just,
		A2($author$project$Protocol$number, $author$project$Protocol$sceneNo, s));
};
var $author$project$Protocol$schemaFromToken = function (t) {
	return (t === 'MIXER') ? $elm$core$Maybe$Just($author$project$Protocol$MixerSchema) : ((t === 'SETTINGS') ? $elm$core$Maybe$Just($author$project$Protocol$SettingsSchema) : ((t === 'MAP') ? $elm$core$Maybe$Just($author$project$Protocol$MapSchema) : ((t === 'ORBIT') ? $elm$core$Maybe$Just($author$project$Protocol$OrbitSchema) : (A2($elm$core$String$startsWith, 'MTX-', t) ? A2(
		$elm$core$Maybe$map,
		$author$project$Protocol$MatrixSchema,
		$author$project$Unit$engineFromName(
			A2($elm$core$String$dropLeft, 4, t))) : A2(
		$elm$core$Maybe$map,
		$author$project$Protocol$EngineSchema,
		$author$project$Unit$engineFromName(t))))));
};
var $author$project$Protocol$Segment = $elm$core$Basics$identity;
var $author$project$Protocol$segment = A3($author$project$Protocol$within, 1, 8, $elm$core$Basics$identity);
var $author$project$Protocol$SlotNeutral = 1;
var $author$project$Protocol$SlotSaved = 0;
var $author$project$Protocol$slotStateOf = function (s) {
	switch (s) {
		case 'saved':
			return $elm$core$Maybe$Just(0);
		case 'neutral':
			return $elm$core$Maybe$Just(1);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$SoundClean = 0;
var $author$project$Protocol$SoundEdited = 1;
var $author$project$Protocol$SoundStale = 2;
var $author$project$Protocol$soundStatusOf = function (s) {
	switch (s) {
		case 'clean':
			return $elm$core$Maybe$Just(0);
		case 'edited':
			return $elm$core$Maybe$Just(1);
		case 'stale':
			return $elm$core$Maybe$Just(2);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$StepNo = $elm$core$Basics$identity;
var $author$project$Protocol$stepNo = A3($author$project$Protocol$within, 1, 32, $elm$core$Basics$identity);
var $author$project$Protocol$traverse = function (f) {
	return A2(
		$elm$core$List$foldr,
		F2(
			function (s, acc) {
				return A3(
					$elm$core$Maybe$map2,
					$elm$core$List$cons,
					f(s),
					acc);
			}),
		$elm$core$Maybe$Just(_List_Nil));
};
var $author$project$Protocol$VariantName = $elm$core$Basics$identity;
var $author$project$Protocol$variantName = function (s) {
	return (s === '-') ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(s);
};
var $author$project$Protocol$yesNoOf = function (s) {
	switch (s) {
		case 'yes':
			return $elm$core$Maybe$Just(1);
		case 'no':
			return $elm$core$Maybe$Just(0);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Protocol$answer = function (ts) {
	_v0$51:
	while (true) {
		if (ts.b) {
			switch (ts.a) {
				case 'ed':
					if ((((((((ts.b.b && (ts.b.a === 'hello')) && ts.b.b.b) && ts.b.b.b.b) && ts.b.b.b.b.b) && (ts.b.b.b.b.a === 'part')) && ts.b.b.b.b.b.b) && ts.b.b.b.b.b.b.b) && (!ts.b.b.b.b.b.b.b.b)) {
						var _v1 = ts.b;
						var _v2 = _v1.b;
						var proto = _v2.a;
						var _v3 = _v2.b;
						var build = _v3.a;
						var _v4 = _v3.b;
						var _v5 = _v4.b;
						var n = _v5.a;
						var _v6 = _v5.b;
						var engine = _v6.a;
						return A2(
							$elm$core$Maybe$map,
							function (pr) {
								return A4($author$project$Protocol$hello, pr, build, n, engine);
							},
							$author$project$Protocol$nat(proto));
					} else {
						break _v0$51;
					}
				case 'schema':
					if (((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && (!ts.b.b.b.b.b)) {
						var _v7 = ts.b;
						var token = _v7.a;
						var _v8 = _v7.b;
						var pages = _v8.a;
						var _v9 = _v8.b;
						var hash = _v9.a;
						return A4(
							$elm$core$Maybe$map3,
							F3(
								function (sc, n, h) {
									return $author$project$Protocol$SchemaIs(
										{r: h, aj: n, m: sc});
								}),
							$author$project$Protocol$schemaFromToken(token),
							$author$project$Protocol$nat(pages),
							$author$project$Hash$fromHex(hash));
					} else {
						break _v0$51;
					}
				case 'mixer':
					if (!ts.b.b) {
						return $elm$core$Maybe$Just($author$project$Protocol$MixerIs);
					} else {
						break _v0$51;
					}
				case 'page':
					if (((((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && (ts.b.b.b.a === 'of')) && ts.b.b.b.b.b) && (!ts.b.b.b.b.b.b)) {
						var _v10 = ts.b;
						var n = _v10.a;
						var _v11 = _v10.b;
						var label = _v11.a;
						var _v12 = _v11.b;
						var _v13 = _v12.b;
						var count = _v13.a;
						return A4(
							$elm$core$Maybe$map3,
							F3(
								function (a, l, b) {
									return $author$project$Protocol$Page(
										{cW: b, ek: l, f2: a});
								}),
							$author$project$Protocol$nat(n),
							$author$project$Protocol$pageLabelFrom(label),
							$author$project$Protocol$nat(count));
					} else {
						break _v0$51;
					}
				case 'panel':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						var _v14 = ts.b;
						var name = _v14.a;
						var _v15 = _v14.b;
						var variant = _v15.a;
						return $elm$core$Maybe$Just(
							$author$project$Protocol$Panel(
								{
									a6: name,
									e2: $author$project$Protocol$variantName(variant)
								}));
					} else {
						break _v0$51;
					}
				case 'part':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						var _v16 = ts.b;
						var n = _v16.a;
						var _v17 = _v16.b;
						var engine = _v17.a;
						return $elm$core$Maybe$Just(
							$author$project$Protocol$faulty(
								A3(
									$elm$core$Result$map2,
									$author$project$Protocol$PartIs,
									$author$project$Protocol$partOf(n),
									$author$project$Protocol$engineOf(engine))));
					} else {
						break _v0$51;
					}
				case 'param':
					if (((((((((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && ts.b.b.b.b.b) && ts.b.b.b.b.b.b) && ts.b.b.b.b.b.b.b) && ts.b.b.b.b.b.b.b.b) && ts.b.b.b.b.b.b.b.b.b) && ts.b.b.b.b.b.b.b.b.b.b) && (!ts.b.b.b.b.b.b.b.b.b.b.b)) {
						var _v18 = ts.b;
						var a = _v18.a;
						var _v19 = _v18.b;
						var label = _v19.a;
						var _v20 = _v19.b;
						var kind = _v20.a;
						var _v21 = _v20.b;
						var scale = _v21.a;
						var _v22 = _v21.b;
						var lo = _v22.a;
						var _v23 = _v22.b;
						var hi = _v23.a;
						var _v24 = _v23.b;
						var step = _v24.a;
						var _v25 = _v24.b;
						var def = _v25.a;
						var _v26 = _v25.b;
						var flags = _v26.a;
						return A2(
							$elm$core$Maybe$andThen,
							function (_v27) {
								var sc = _v27.a;
								var fl = _v27.b;
								return A7(
									$author$project$Protocol$param,
									a,
									label,
									kind,
									sc,
									fl,
									_Utils_Tuple2(lo, hi),
									_Utils_Tuple2(step, def));
							},
							A3(
								$elm$core$Maybe$map2,
								$elm$core$Tuple$pair,
								$author$project$Protocol$scaleOf(scale),
								$author$project$Protocol$flagsOf(flags)));
					} else {
						break _v0$51;
					}
				case 'opt':
					if (((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && (!ts.b.b.b.b.b)) {
						var _v28 = ts.b;
						var a = _v28.a;
						var _v29 = _v28.b;
						var i = _v29.a;
						var _v30 = _v29.b;
						var name = _v30.a;
						return A3(
							$elm$core$Maybe$map2,
							F2(
								function (x, ix) {
									return $author$project$Protocol$Opt(
										{cQ: x, fS: ix, a6: name});
								}),
							$author$project$Addr$fromWire(a),
							A2(
								$elm$core$Maybe$andThen,
								$author$project$Protocol$optIndex,
								$author$project$Protocol$nat(i)));
					} else {
						break _v0$51;
					}
				case 'route':
					if (((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && (!ts.b.b.b.b.b)) {
						var _v31 = ts.b;
						var a = _v31.a;
						var _v32 = _v31.b;
						var b = _v32.a;
						var _v33 = _v32.b;
						var c = _v33.a;
						var _v34 = $author$project$Protocol$int(b);
						if (!_v34.$) {
							var n = _v34.a;
							return A2(
								$elm$core$Maybe$map,
								function (x) {
									return $author$project$Protocol$RouteIs(
										{cR: n, dV: x, aD: c});
								},
								$author$project$Protocol$cell(a));
						} else {
							return A3(
								$elm$core$Maybe$map2,
								F2(
									function (x, k) {
										return $author$project$Protocol$Route(
											{dV: x, db: k, ek: a});
									}),
								$author$project$Protocol$cell(b),
								$author$project$Protocol$routeKind(c));
						}
					} else {
						break _v0$51;
					}
				case 'unroute':
					if (ts.b.b && (!ts.b.b.b)) {
						var _v35 = ts.b;
						var c = _v35.a;
						return A2(
							$elm$core$Maybe$map,
							$author$project$Protocol$Unroute,
							$author$project$Protocol$cell(c));
					} else {
						break _v0$51;
					}
				case 'routes':
					if (ts.b.b && (!ts.b.b.b)) {
						var _v36 = ts.b;
						var n = _v36.a;
						return A2(
							$elm$core$Maybe$map,
							$elm$core$Basics$always($author$project$Protocol$RoutesIs),
							$author$project$Protocol$nat(n));
					} else {
						break _v0$51;
					}
				case 'src':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						var _v37 = ts.b;
						var src = _v37.a;
						var _v38 = _v37.b;
						var label = _v38.a;
						return $elm$core$Maybe$Just(
							$author$project$Protocol$Src(
								{ek: label, gr: src}));
					} else {
						break _v0$51;
					}
				case 'col':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						var _v39 = ts.b;
						var tag = _v39.a;
						var _v40 = _v39.b;
						var a = _v40.a;
						return A2(
							$elm$core$Maybe$map,
							function (x) {
								return $author$project$Protocol$Col(
									{cQ: x, gv: tag});
							},
							$author$project$Addr$fromWire(a));
					} else {
						break _v0$51;
					}
				case 'amount':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						var _v41 = ts.b;
						var lo = _v41.a;
						var _v42 = _v41.b;
						var hi = _v42.a;
						return A3(
							$elm$core$Maybe$map2,
							$author$project$Protocol$AmountRange,
							$author$project$Protocol$int(lo),
							$author$project$Protocol$int(hi));
					} else {
						break _v0$51;
					}
				case 'dests':
					if (ts.b.b && (!ts.b.b.b)) {
						var _v43 = ts.b;
						var n = _v43.a;
						return A2(
							$elm$core$Maybe$map,
							$author$project$Protocol$Dests,
							$author$project$Protocol$nat(n));
					} else {
						break _v0$51;
					}
				case 'source':
					if (ts.b.b && (!ts.b.b.b)) {
						var _v44 = ts.b;
						var text = _v44.a;
						return $elm$core$Maybe$Just(
							$author$project$Protocol$Source(text));
					} else {
						break _v0$51;
					}
				case 'val':
					if ((((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && ts.b.b.b.b.b) && (!ts.b.b.b.b.b.b)) {
						var _v45 = ts.b;
						var a = _v45.a;
						var _v46 = _v45.b;
						var norm = _v46.a;
						var _v47 = _v46.b;
						var stored = _v47.a;
						var _v48 = _v47.b;
						var text = _v48.a;
						return A4(
							$elm$core$Maybe$map3,
							F3(
								function (x, n, s) {
									return $author$project$Protocol$Val(
										{cQ: x, bI: n, aU: s, aD: text});
								}),
							$author$project$Addr$fromWire(a),
							$author$project$Protocol$num(norm),
							$author$project$Protocol$num(stored));
					} else {
						break _v0$51;
					}
				case 'held':
					if (((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && (!ts.b.b.b.b.b)) {
						var _v49 = ts.b;
						var token = _v49.a;
						var _v50 = _v49.b;
						var norm = _v50.a;
						var _v51 = _v50.b;
						var text = _v51.a;
						return A3(
							$elm$core$Maybe$map2,
							F2(
								function (dimAt, dimNorm) {
									return $author$project$Protocol$Dimmed(
										{cQ: dimAt, bI: dimNorm, aD: text});
								}),
							$author$project$Addr$fromWire(token),
							$author$project$Protocol$num(norm));
					} else {
						break _v0$51;
					}
				case 'refused':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						if (ts.b.a === 'more') {
							var _v52 = ts.b;
							var _v53 = _v52.b;
							var n = _v53.a;
							return A2(
								$elm$core$Maybe$map,
								$author$project$Protocol$RefusedMore,
								$author$project$Protocol$nat(n));
						} else {
							var _v54 = ts.b;
							var a = _v54.a;
							var _v55 = _v54.b;
							var why = _v55.a;
							return A2(
								$elm$core$Maybe$map,
								function (x) {
									return A2($author$project$Protocol$Refused, x, why);
								},
								$author$project$Addr$fromWire(a));
						}
					} else {
						break _v0$51;
					}
				case 'crumb':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						var _v56 = ts.b;
						var list = _v56.a;
						var _v57 = _v56.b;
						var row = _v57.a;
						return $elm$core$Maybe$Just(
							$author$project$Protocol$Crumb(
								{f$: list, go: row}));
					} else {
						break _v0$51;
					}
				case 'settings':
					if (!ts.b.b) {
						return $elm$core$Maybe$Just($author$project$Protocol$SettingsIs);
					} else {
						break _v0$51;
					}
				case 'project':
					if ((((((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && ts.b.b.b.b.b) && (ts.b.b.b.b.a === 'gen')) && ts.b.b.b.b.b.b) && (!ts.b.b.b.b.b.b.b)) {
						var _v58 = ts.b;
						var name = _v58.a;
						var _v59 = _v58.b;
						var file = _v59.a;
						var _v60 = _v59.b;
						var edits = _v60.a;
						var _v61 = _v60.b;
						var _v62 = _v61.b;
						var g = _v62.a;
						return A4(
							$elm$core$Maybe$map3,
							F3(
								function (f, e, gn) {
									return $author$project$Protocol$ProjectIs(
										{c1: e, fF: f, fM: gn, a6: name});
								}),
							$author$project$Protocol$fileOf(file),
							$author$project$Protocol$editsOf(edits),
							$author$project$Protocol$generationOf(g));
					} else {
						break _v0$51;
					}
				case 'sound':
					if (((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && (!ts.b.b.b.b.b)) {
						var _v63 = ts.b;
						var n = _v63.a;
						var _v64 = _v63.b;
						var name = _v64.a;
						var _v65 = _v64.b;
						var status = _v65.a;
						return A2(
							$elm$core$Maybe$map,
							function (st) {
								return $author$project$Protocol$faulty(
									A2(
										$elm$core$Result$map,
										function (p) {
											return $author$project$Protocol$SoundIs(
												{a6: name, ez: p, bX: st});
										},
										$author$project$Protocol$partOf(n)));
							},
							$author$project$Protocol$soundStatusOf(status));
					} else {
						break _v0$51;
					}
				case 'engine':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						var _v66 = ts.b;
						var n = _v66.a;
						var _v67 = _v66.b;
						var engine = _v67.a;
						return $elm$core$Maybe$Just(
							$author$project$Protocol$faulty(
								A3(
									$elm$core$Result$map2,
									$author$project$Protocol$EngineIs,
									$author$project$Protocol$partOf(n),
									$author$project$Protocol$engineOf(engine))));
					} else {
						break _v0$51;
					}
				case 'toast':
					if (ts.b.b && (!ts.b.b.b)) {
						var _v68 = ts.b;
						var text = _v68.a;
						return $elm$core$Maybe$Just(
							$author$project$Protocol$ToastIs(text));
					} else {
						break _v0$51;
					}
				case 'projects':
					if (ts.b.b) {
						if (!ts.b.b.b) {
							var _v69 = ts.b;
							var n = _v69.a;
							return A2(
								$elm$core$Maybe$map,
								function (c) {
									return $author$project$Protocol$ProjectsIs(
										{cW: c, dl: false});
								},
								$author$project$Protocol$nat(n));
						} else {
							if ((ts.b.b.a === 'more') && (!ts.b.b.b.b)) {
								var _v70 = ts.b;
								var n = _v70.a;
								var _v71 = _v70.b;
								return A2(
									$elm$core$Maybe$map,
									function (c) {
										return $author$project$Protocol$ProjectsIs(
											{cW: c, dl: true});
									},
									$author$project$Protocol$nat(n));
							} else {
								break _v0$51;
							}
						}
					} else {
						break _v0$51;
					}
				case 'proj':
					if ((((((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && ts.b.b.b.b.b) && (ts.b.b.b.b.a === 'gen')) && ts.b.b.b.b.b.b) && (!ts.b.b.b.b.b.b.b)) {
						var _v72 = ts.b;
						var id = _v72.a;
						var _v73 = _v72.b;
						var name = _v73.a;
						var _v74 = _v73.b;
						var health = _v74.a;
						var _v75 = _v74.b;
						var _v76 = _v75.b;
						var g = _v76.a;
						return A4(
							$elm$core$Maybe$map3,
							F3(
								function (i, h, gn) {
									return $author$project$Protocol$Proj(
										{fM: gn, fP: h, fQ: i, a6: name});
								}),
							A2(
								$elm$core$Maybe$andThen,
								$author$project$Protocol$projectId,
								$author$project$Protocol$nat(id)),
							$author$project$Protocol$healthOf(health),
							$author$project$Protocol$generationOf(g));
					} else {
						break _v0$51;
					}
				case 'input':
					if (ts.b.b) {
						var _v77 = ts.b;
						var form = _v77.a;
						var kinds = _v77.b;
						return A3(
							$elm$core$Maybe$map2,
							F2(
								function (f, ks) {
									return $author$project$Protocol$InputIs(
										{fK: f, fW: ks});
								}),
							$author$project$Protocol$formOf(form),
							A2($author$project$Protocol$traverse, $author$project$Protocol$mapKindOf, kinds));
					} else {
						break _v0$51;
					}
				case 'kind':
					if (((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && (!ts.b.b.b.b.b)) {
						var _v78 = ts.b;
						var k = _v78.a;
						var _v79 = _v78.b;
						var head = _v79.a;
						var _v80 = _v79.b;
						var tail = _v80.a;
						return A2(
							$elm$core$Maybe$map,
							function (x) {
								return $author$project$Protocol$KindIs(
									{fO: head, db: x, gx: tail});
							},
							$author$project$Protocol$mapKindOf(k));
					} else {
						break _v0$51;
					}
				case 'ccs':
					var ns = ts.b;
					return A2(
						$elm$core$Maybe$map,
						$author$project$Protocol$CcsAre,
						A2(
							$author$project$Protocol$traverse,
							A2(
								$elm$core$Basics$composeR,
								$author$project$Protocol$nat,
								$elm$core$Maybe$andThen($author$project$Protocol$controlNo)),
							ns));
				case 'msbs':
					var ns = ts.b;
					return A2(
						$elm$core$Maybe$map,
						$author$project$Protocol$MsbsAre,
						A2(
							$author$project$Protocol$traverse,
							A2(
								$elm$core$Basics$composeR,
								$author$project$Protocol$nat,
								$elm$core$Maybe$andThen($author$project$Protocol$msb)),
							ns));
				case 'span':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						var _v81 = ts.b;
						var lo = _v81.a;
						var _v82 = _v81.b;
						var hi = _v82.a;
						return A3(
							$elm$core$Maybe$map2,
							$author$project$Protocol$SpanIs,
							$author$project$Protocol$place(lo),
							$author$project$Protocol$place(hi));
					} else {
						break _v0$51;
					}
				case 'rows':
					if (ts.b.b && (!ts.b.b.b)) {
						var _v83 = ts.b;
						var n = _v83.a;
						return A2(
							$elm$core$Maybe$map,
							$author$project$Protocol$RowsAre,
							$author$project$Protocol$nat(n));
					} else {
						break _v0$51;
					}
				case 'maprows':
					if (ts.b.b && (!ts.b.b.b)) {
						var _v84 = ts.b;
						var n = _v84.a;
						return A2(
							$elm$core$Maybe$map,
							$author$project$Protocol$MapRowsAre,
							$author$project$Protocol$nat(n));
					} else {
						break _v0$51;
					}
				case 'map':
					if (((((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && (ts.b.b.b.a === 'keep')) && ts.b.b.b.b.b) && (!ts.b.b.b.b.b.b)) {
						var _v85 = ts.b;
						var n = _v85.a;
						var _v86 = _v85.b;
						var name = _v86.a;
						var _v87 = _v86.b;
						var _v88 = _v87.b;
						var k = _v88.a;
						return A3(
							$author$project$Protocol$mapHeader,
							n,
							$elm$core$Maybe$Just(name),
							k);
					} else {
						break _v0$51;
					}
				case 'row':
					if ((((((((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && ts.b.b.b.b.b) && ts.b.b.b.b.b.b) && ts.b.b.b.b.b.b.b) && ts.b.b.b.b.b.b.b.b) && ts.b.b.b.b.b.b.b.b.b) && (!ts.b.b.b.b.b.b.b.b.b.b)) {
						var _v89 = ts.b;
						var r = _v89.a;
						var _v90 = _v89.b;
						var input = _v90.a;
						var _v91 = _v90.b;
						var kind = _v91.a;
						var _v92 = _v91.b;
						var a = _v92.a;
						var _v93 = _v92.b;
						var lo = _v93.a;
						var _v94 = _v93.b;
						var hi = _v94.a;
						var _v95 = _v94.b;
						var echo = _v95.a;
						var _v96 = _v95.b;
						var status = _v96.a;
						return A7(
							$author$project$Protocol$rowLine,
							r,
							input,
							kind,
							a,
							_Utils_Tuple2(lo, hi),
							echo,
							status);
					} else {
						break _v0$51;
					}
				case 'learn':
					if (ts.b.b && ts.b.b.b) {
						if (ts.b.b.b.b) {
							if (!ts.b.b.b.b.b) {
								switch (ts.b.a) {
									case 'armed':
										var _v99 = ts.b;
										var _v100 = _v99.b;
										var a = _v100.a;
										var _v101 = _v100.b;
										var band = _v101.a;
										return A2(
											$elm$core$Maybe$map,
											function (x) {
												return $author$project$Protocol$LearnIs(
													{
														ah: $author$project$Protocol$Armed(x),
														$7: band
													});
											},
											$author$project$Protocol$addrOrNone(a));
									case 'sensing':
										var _v102 = ts.b;
										var _v103 = _v102.b;
										var r = _v103.a;
										var _v104 = _v103.b;
										var band = _v104.a;
										return A2(
											$elm$core$Maybe$andThen,
											function (x) {
												if (!x.$) {
													var i = x.a;
													return $elm$core$Maybe$Just(
														$author$project$Protocol$LearnIs(
															{
																ah: $author$project$Protocol$Sensing(i),
																$7: band
															}));
												} else {
													return $elm$core$Maybe$Nothing;
												}
											},
											$author$project$Protocol$rowOf(r));
									default:
										break _v0$51;
								}
							} else {
								break _v0$51;
							}
						} else {
							switch (ts.b.a) {
								case 'off':
									var _v97 = ts.b;
									var _v98 = _v97.b;
									var band = _v98.a;
									return $elm$core$Maybe$Just(
										$author$project$Protocol$LearnIs(
											{ah: $author$project$Protocol$NotLearning, $7: band}));
								case 'pointing':
									var _v106 = ts.b;
									var _v107 = _v106.b;
									var band = _v107.a;
									return $elm$core$Maybe$Just(
										$author$project$Protocol$LearnIs(
											{ah: $author$project$Protocol$Pointing, $7: band}));
								default:
									break _v0$51;
							}
						}
					} else {
						break _v0$51;
					}
				case 'mapfile':
					if (ts.b.b && (!ts.b.b.b)) {
						var _v108 = ts.b;
						var name = _v108.a;
						return $elm$core$Maybe$Just(
							$author$project$Protocol$MapFileIs(name));
					} else {
						break _v0$51;
					}
				case 'act':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						var _v109 = ts.b;
						var label = _v109.a;
						var _v110 = _v109.b;
						var token = _v110.a;
						return A2(
							$elm$core$Maybe$map,
							function (x) {
								return $author$project$Protocol$Act(
									{dV: x, ek: label});
							},
							$author$project$Protocol$actCellOf(token));
					} else {
						break _v0$51;
					}
				case 'orbit':
					if (!ts.b.b) {
						return $elm$core$Maybe$Just($author$project$Protocol$OrbitIs);
					} else {
						break _v0$51;
					}
				case 'song':
					if (((((((((((((ts.b.b && ts.b.b.b) && (ts.b.b.a === 'clock')) && ts.b.b.b.b) && ts.b.b.b.b.b) && (ts.b.b.b.b.a === 'scene')) && ts.b.b.b.b.b.b) && ts.b.b.b.b.b.b.b) && (ts.b.b.b.b.b.b.a === 'queued')) && ts.b.b.b.b.b.b.b.b) && ts.b.b.b.b.b.b.b.b.b) && (ts.b.b.b.b.b.b.b.b.a === 'edited')) && ts.b.b.b.b.b.b.b.b.b.b) && (!ts.b.b.b.b.b.b.b.b.b.b.b)) {
						var _v111 = ts.b;
						var playback = _v111.a;
						var _v112 = _v111.b;
						var _v113 = _v112.b;
						var clock = _v113.a;
						var _v114 = _v113.b;
						var _v115 = _v114.b;
						var n = _v115.a;
						var _v116 = _v115.b;
						var _v117 = _v116.b;
						var q = _v117.a;
						var _v118 = _v117.b;
						var _v119 = _v118.b;
						var e = _v119.a;
						return A4(
							$elm$core$Maybe$map3,
							F3(
								function (_v120, _v121, ed) {
									var pb = _v120.a;
									var ck = _v120.b;
									var sc = _v121.a;
									var qd = _v121.b;
									return $author$project$Protocol$SongIs(
										{dX: ck, c1: ed, eD: pb, eJ: qd, eQ: sc});
								}),
							A3(
								$elm$core$Maybe$map2,
								$elm$core$Tuple$pair,
								$author$project$Protocol$playbackOf(playback),
								$author$project$Protocol$clockOf(clock)),
							A3(
								$elm$core$Maybe$map2,
								$elm$core$Tuple$pair,
								A2($author$project$Protocol$number, $author$project$Protocol$sceneNo, n),
								$author$project$Protocol$sceneOrNone(q)),
							$author$project$Protocol$yesNoOf(e));
					} else {
						break _v0$51;
					}
				case 'slot':
					if (((((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && (ts.b.b.b.a === 'rev')) && ts.b.b.b.b.b) && (!ts.b.b.b.b.b.b)) {
						var _v122 = ts.b;
						var n = _v122.a;
						var _v123 = _v122.b;
						var state = _v123.a;
						var _v124 = _v123.b;
						var _v125 = _v124.b;
						var r = _v125.a;
						return A4(
							$elm$core$Maybe$map3,
							F3(
								function (sc, st, rv) {
									return $author$project$Protocol$SlotIs(
										{eO: rv, gq: sc, eU: st});
								}),
							A2($author$project$Protocol$number, $author$project$Protocol$sceneNo, n),
							$author$project$Protocol$slotStateOf(state),
							A2($author$project$Protocol$number, $author$project$Protocol$rev, r));
					} else {
						break _v0$51;
					}
				case 'chord':
					if ((ts.b.b && ts.b.b.b) && (!ts.b.b.b.b)) {
						var _v126 = ts.b;
						var sg = _v126.a;
						var _v127 = _v126.b;
						var d = _v127.a;
						return A3(
							$elm$core$Maybe$map2,
							$author$project$Protocol$ChordIs,
							A2($author$project$Protocol$number, $author$project$Protocol$segment, sg),
							A2($author$project$Protocol$number, $author$project$Protocol$degree, d));
					} else {
						break _v0$51;
					}
				case 'scale':
					if (ts.b.b && (!ts.b.b.b)) {
						var _v128 = ts.b;
						var m = _v128.a;
						return A2(
							$elm$core$Maybe$map,
							$author$project$Protocol$ScaleIs,
							A2($author$project$Protocol$number, $author$project$Protocol$scaleMask, m));
					} else {
						break _v0$51;
					}
				case 'step':
					if (((ts.b.b && ts.b.b.b) && ts.b.b.b.b) && (!ts.b.b.b.b.b)) {
						var _v129 = ts.b;
						var r = _v129.a;
						var _v130 = _v129.b;
						var i = _v130.a;
						var _v131 = _v130.b;
						var n = _v131.a;
						return A4(
							$elm$core$Maybe$map3,
							$author$project$Protocol$StepIs,
							A2($author$project$Protocol$number, $author$project$Protocol$ringNo, r),
							A2($author$project$Protocol$number, $author$project$Protocol$stepNo, i),
							A2($author$project$Protocol$number, $author$project$Protocol$note, n));
					} else {
						break _v0$51;
					}
				case 'pool':
					if (ts.b.b) {
						var _v132 = ts.b;
						var r = _v132.a;
						var ns = _v132.b;
						return A3(
							$elm$core$Maybe$map2,
							$author$project$Protocol$PoolIs,
							A2($author$project$Protocol$number, $author$project$Protocol$ringNo, r),
							A2(
								$elm$core$Maybe$andThen,
								$author$project$Protocol$notePool,
								A2(
									$author$project$Protocol$traverse,
									$author$project$Protocol$number($author$project$Protocol$note),
									ns)));
					} else {
						break _v0$51;
					}
				default:
					break _v0$51;
			}
		} else {
			break _v0$51;
		}
	}
	return $elm$core$Maybe$Nothing;
};
var $author$project$Unit$Gen = $elm$core$Basics$identity;
var $author$project$Unit$genFromInt = function (n) {
	return (n >= 1) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
};
var $author$project$Protocol$SetRefused = F2(
	function (a, b) {
		return {$: 5, a: a, b: b};
	});
var $author$project$Protocol$setRefusal = function (rest) {
	var plain = $author$project$Protocol$Err_('ed set ' + rest);
	var _v0 = $elm$core$String$words(rest);
	if (_v0.b) {
		if (_v0.b.b) {
			if (((_v0.a === 'has') && (_v0.b.a === 'no')) && _v0.b.b.b) {
				var _v1 = _v0.b;
				var _v2 = _v1.b;
				var a = _v2.a;
				return A2(
					$elm$core$Maybe$withDefault,
					plain,
					A2(
						$elm$core$Maybe$map,
						function (x) {
							return A2($author$project$Protocol$SetRefused, x, rest);
						},
						$author$project$Addr$fromWire(a)));
			} else {
				var a = _v0.a;
				var why = _v0.b;
				return A2(
					$elm$core$Maybe$withDefault,
					plain,
					A2(
						$elm$core$Maybe$map,
						function (x) {
							return A2(
								$author$project$Protocol$SetRefused,
								x,
								A2($elm$core$String$join, ' ', why));
						},
						$author$project$Addr$fromWire(a)));
			}
		} else {
			return plain;
		}
	} else {
		return plain;
	}
};
var $elm$core$String$dropRight = F2(
	function (n, string) {
		return (n < 1) ? string : A3($elm$core$String$slice, 0, -n, string);
	});
var $author$project$Protocol$stripCr = function (s) {
	return A2($elm$core$String$endsWith, '\u000D', s) ? A2($elm$core$String$dropRight, 1, s) : s;
};
var $elm$core$Char$fromCode = _Char_fromCode;
var $elm$core$String$fromList = _String_fromList;
var $author$project$Protocol$hexDigit = function (c) {
	return $elm$core$Char$isDigit(c) ? $elm$core$Maybe$Just(
		$elm$core$Char$toCode(c) - 48) : (((c >= 'A') && (c <= 'F')) ? $elm$core$Maybe$Just(
		$elm$core$Char$toCode(c) - 55) : $elm$core$Maybe$Nothing);
};
var $author$project$Protocol$hexByte = F2(
	function (h, l) {
		return A3(
			$elm$core$Maybe$map2,
			F2(
				function (a, b) {
					return (16 * a) + b;
				}),
			$author$project$Protocol$hexDigit(h),
			$author$project$Protocol$hexDigit(l));
	});
var $author$project$Protocol$quoted = F2(
	function (cs, w) {
		quoted:
		while (true) {
			_v0$8:
			while (true) {
				if (!cs.b) {
					return $elm$core$Maybe$Nothing;
				} else {
					switch (cs.a) {
						case '\"':
							if (!cs.b.b) {
								return $elm$core$Maybe$Just(
									_Utils_Tuple2(
										$elm$core$String$fromList(
											$elm$core$List$reverse(w)),
										_List_Nil));
							} else {
								if (' ' === cs.b.a) {
									var _v1 = cs.b;
									var rest = _v1.b;
									return $elm$core$Maybe$Just(
										_Utils_Tuple2(
											$elm$core$String$fromList(
												$elm$core$List$reverse(w)),
											A2($elm$core$List$cons, ' ', rest)));
								} else {
									return $elm$core$Maybe$Nothing;
								}
							}
						case '\\':
							if (cs.b.b) {
								switch (cs.b.a) {
									case '\\':
										var _v2 = cs.b;
										var rest = _v2.b;
										var $temp$cs = rest,
											$temp$w = A2($elm$core$List$cons, '\\', w);
										cs = $temp$cs;
										w = $temp$w;
										continue quoted;
									case '\"':
										var _v3 = cs.b;
										var rest = _v3.b;
										var $temp$cs = rest,
											$temp$w = A2($elm$core$List$cons, '\"', w);
										cs = $temp$cs;
										w = $temp$w;
										continue quoted;
									case 'x':
										if (cs.b.b.b && cs.b.b.b.b) {
											if (((((((('C' === cs.b.b.a) && ('2' === cs.b.b.b.a)) && cs.b.b.b.b.b) && ('\\' === cs.b.b.b.b.a)) && cs.b.b.b.b.b.b) && ('x' === cs.b.b.b.b.b.a)) && cs.b.b.b.b.b.b.b) && cs.b.b.b.b.b.b.b.b) {
												var _v4 = cs.b;
												var _v5 = _v4.b;
												var _v6 = _v5.b;
												var _v7 = _v6.b;
												var _v8 = _v7.b;
												var _v9 = _v8.b;
												var h = _v9.a;
												var _v10 = _v9.b;
												var l = _v10.a;
												var rest = _v10.b;
												return A2(
													$elm$core$Maybe$andThen,
													function (b) {
														return ((b >= 128) && (b < 160)) ? A2(
															$author$project$Protocol$quoted,
															rest,
															A2(
																$elm$core$List$cons,
																$elm$core$Char$fromCode(b),
																w)) : $elm$core$Maybe$Nothing;
													},
													A2($author$project$Protocol$hexByte, h, l));
											} else {
												var _v11 = cs.b;
												var _v12 = _v11.b;
												var h = _v12.a;
												var _v13 = _v12.b;
												var l = _v13.a;
												var rest = _v13.b;
												return A2(
													$elm$core$Maybe$andThen,
													function (b) {
														return (b < 128) ? A2(
															$author$project$Protocol$quoted,
															rest,
															A2(
																$elm$core$List$cons,
																$elm$core$Char$fromCode(b),
																w)) : $elm$core$Maybe$Nothing;
													},
													A2($author$project$Protocol$hexByte, h, l));
											}
										} else {
											break _v0$8;
										}
									default:
										break _v0$8;
								}
							} else {
								break _v0$8;
							}
						default:
							var c = cs.a;
							var rest = cs.b;
							var $temp$cs = rest,
								$temp$w = A2($elm$core$List$cons, c, w);
							cs = $temp$cs;
							w = $temp$w;
							continue quoted;
					}
				}
			}
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Protocol$spanWord = F2(
	function (cs, w) {
		spanWord:
		while (true) {
			if (!cs.b) {
				return _Utils_Tuple2(
					$elm$core$String$fromList(
						$elm$core$List$reverse(w)),
					_List_Nil);
			} else {
				if (' ' === cs.a) {
					return _Utils_Tuple2(
						$elm$core$String$fromList(
							$elm$core$List$reverse(w)),
						cs);
				} else {
					var c = cs.a;
					var rest = cs.b;
					var $temp$cs = rest,
						$temp$w = A2($elm$core$List$cons, c, w);
					cs = $temp$cs;
					w = $temp$w;
					continue spanWord;
				}
			}
		}
	});
var $author$project$Protocol$go = F2(
	function (cs, acc) {
		go:
		while (true) {
			if (!cs.b) {
				return $elm$core$Maybe$Just(acc);
			} else {
				switch (cs.a) {
					case ' ':
						var rest = cs.b;
						var $temp$cs = rest,
							$temp$acc = acc;
						cs = $temp$cs;
						acc = $temp$acc;
						continue go;
					case '\"':
						var rest = cs.b;
						return A2(
							$elm$core$Maybe$andThen,
							function (_v1) {
								var t = _v1.a;
								var after = _v1.b;
								return A2(
									$author$project$Protocol$go,
									after,
									A2($elm$core$List$cons, t, acc));
							},
							A2($author$project$Protocol$quoted, rest, _List_Nil));
					default:
						var _v2 = A2($author$project$Protocol$spanWord, cs, _List_Nil);
						var w = _v2.a;
						var after = _v2.b;
						var $temp$cs = after,
							$temp$acc = A2($elm$core$List$cons, w, acc);
						cs = $temp$cs;
						acc = $temp$acc;
						continue go;
				}
			}
		}
	});
var $elm$core$String$foldr = _String_foldr;
var $elm$core$String$toList = function (string) {
	return A3($elm$core$String$foldr, $elm$core$List$cons, _List_Nil, string);
};
var $author$project$Protocol$tokens = function (s) {
	return A2(
		$elm$core$Maybe$map,
		$elm$core$List$reverse,
		A2(
			$author$project$Protocol$go,
			$elm$core$String$toList(s),
			_List_Nil));
};
var $elm$core$String$trimLeft = _String_trimLeft;
var $author$project$Protocol$parse = function (raw) {
	var line = $author$project$Protocol$stripCr(raw);
	var trimmed = $elm$core$String$trimLeft(line);
	if (trimmed === 'ERR ed since too large') {
		return $author$project$Protocol$SinceTooLarge;
	} else {
		if (A2($elm$core$String$startsWith, 'ERR ed set ', trimmed)) {
			return $author$project$Protocol$setRefusal(
				A2($elm$core$String$dropLeft, 11, trimmed));
		} else {
			if ((trimmed === 'ERR') || A2($elm$core$String$startsWith, 'ERR ', trimmed)) {
				return $author$project$Protocol$Err_(
					$elm$core$String$trim(
						A2($elm$core$String$dropLeft, 3, trimmed)));
			} else {
				if ((trimmed === 'OK') || A2($elm$core$String$startsWith, 'OK ', trimmed)) {
					var _v0 = $elm$core$String$trim(
						A2($elm$core$String$dropLeft, 2, trimmed));
					switch (_v0) {
						case '':
							return $author$project$Protocol$Ok_($elm$core$Maybe$Nothing);
						case 'queued':
							return $author$project$Protocol$Queued;
						default:
							var m = _v0;
							var _v1 = A2($elm$core$String$split, ' ', m);
							_v1$2:
							while (true) {
								if (_v1.b) {
									if (!_v1.b.b) {
										var n = _v1.a;
										return A2(
											$elm$core$Maybe$withDefault,
											$author$project$Protocol$Unknown,
											A2(
												$elm$core$Maybe$map,
												A2($elm$core$Basics$composeR, $elm$core$Maybe$Just, $author$project$Protocol$Ok_),
												A2(
													$elm$core$Maybe$andThen,
													$author$project$Unit$genFromInt,
													$author$project$Protocol$nat(n))));
									} else {
										if ((_v1.b.a === 'more') && (!_v1.b.b.b)) {
											var n = _v1.a;
											var _v2 = _v1.b;
											return A2(
												$elm$core$Maybe$withDefault,
												$author$project$Protocol$Unknown,
												A2(
													$elm$core$Maybe$map,
													$author$project$Protocol$OkMore,
													A2(
														$elm$core$Maybe$andThen,
														$author$project$Unit$genFromInt,
														$author$project$Protocol$nat(n))));
										} else {
											break _v1$2;
										}
									}
								} else {
									break _v1$2;
								}
							}
							return $author$project$Protocol$Unknown;
					}
				} else {
					var _v3 = $elm$core$String$words(trimmed);
					if ((((((((_v3.b && (_v3.a === 'map')) && _v3.b.b) && _v3.b.b.b) && (_v3.b.b.a === 'none')) && _v3.b.b.b.b) && (_v3.b.b.b.a === 'keep')) && _v3.b.b.b.b.b) && (!_v3.b.b.b.b.b.b)) {
						var _v4 = _v3.b;
						var n = _v4.a;
						var _v5 = _v4.b;
						var _v6 = _v5.b;
						var _v7 = _v6.b;
						var k = _v7.a;
						return A2(
							$elm$core$Maybe$withDefault,
							$author$project$Protocol$Unknown,
							A2(
								$elm$core$Maybe$map,
								$author$project$Protocol$Answer,
								A3($author$project$Protocol$mapHeader, n, $elm$core$Maybe$Nothing, k)));
					} else {
						return A2(
							$elm$core$Maybe$withDefault,
							$author$project$Protocol$Unknown,
							A2(
								$elm$core$Maybe$map,
								$author$project$Protocol$Answer,
								A2(
									$elm$core$Maybe$andThen,
									$author$project$Protocol$answer,
									$author$project$Protocol$tokens(line))));
					}
				}
			}
		}
	}
};
var $author$project$Protocol$firstPage = 0;
var $author$project$Model$recallMissed = function (m) {
	var _v0 = m.b;
	switch (_v0.$) {
		case 2:
			var s = _v0.a;
			var reply = _v0.b;
			return _Utils_update(
				m,
				{
					f: $elm$core$Maybe$Nothing,
					aO: $author$project$Schema$empty,
					aP: _List_Nil,
					b: A3($author$project$Model$Describing, s, reply, $author$project$Protocol$firstPage)
				});
		case 0:
			return m;
		case 1:
			return m;
		case 3:
			return m;
		case 4:
			return m;
		default:
			return m;
	}
};
var $author$project$Schema$pageCount = function (_v0) {
	var s = _v0;
	return s.cW;
};
var $author$project$Schema$pages = function (_v0) {
	var s = _v0;
	return s.aj;
};
var $author$project$Model$read = F2(
	function (raw, acc) {
		if (!acc.$) {
			var sch = acc.a;
			var _v1 = $author$project$Protocol$parse(raw);
			switch (_v1.$) {
				case 0:
					var a = _v1.a;
					return $elm$core$Result$Ok(
						A2($author$project$Schema$add, a, sch));
				case 1:
					return $elm$core$Result$Err(raw);
				case 2:
					return $elm$core$Result$Err(raw);
				case 3:
					return $elm$core$Result$Err(raw);
				case 4:
					return $elm$core$Result$Err(raw);
				case 5:
					return $elm$core$Result$Err(raw);
				case 6:
					return $elm$core$Result$Err(raw);
				default:
					return $elm$core$Result$Err(raw);
			}
		} else {
			return acc;
		}
	});
var $author$project$Model$recalled = F2(
	function (r, m) {
		var _v0 = m.b;
		switch (_v0.$) {
			case 2:
				var s = _v0.a;
				var reply = _v0.b;
				if (!_Utils_eq(
					r.eg,
					A2($author$project$Model$cacheKey, s, reply.r))) {
					return m;
				} else {
					var describe = $author$project$Model$recallMissed(m);
					var _v1 = A2(
						$elm$core$Maybe$map,
						function (ls) {
							return _Utils_Tuple2(
								_Utils_eq(
									$author$project$Hash$ofLines(ls),
									reply.r),
								A3(
									$elm$core$List$foldl,
									$author$project$Model$read,
									$elm$core$Result$Ok($author$project$Schema$empty),
									ls));
						},
						r.eo);
					if (!_v1.$) {
						if (_v1.a.a) {
							if (!_v1.a.b.$) {
								var _v2 = _v1.a;
								var sch = _v2.b.a;
								return (_Utils_eq(
									$author$project$Schema$pageCount(sch),
									$elm$core$Maybe$Just(reply.aj)) && _Utils_eq(
									$elm$core$List$length(
										$author$project$Schema$pages(sch)),
									reply.aj)) ? $author$project$Model$readNext(
									A3(
										$author$project$Model$install,
										s,
										{r: reply.r, m: sch},
										_Utils_update(
											m,
											{f: $elm$core$Maybe$Nothing}))) : describe;
							} else {
								var _v3 = _v1.a;
								var l = _v3.b.a;
								return _Utils_update(
									m,
									{
										f: $elm$core$Maybe$Nothing,
										b: $author$project$Model$Halted(
											A2(
												$author$project$Model$BadSchema,
												s,
												$author$project$Model$Unreadable(l)))
									});
							}
						} else {
							var _v4 = _v1.a;
							return describe;
						}
					} else {
						return describe;
					}
				}
			case 0:
				return m;
			case 1:
				return m;
			case 3:
				return m;
			case 4:
				return m;
			default:
				return m;
		}
	});
var $author$project$Model$schemaOf = F2(
	function (a, m) {
		var _v0 = _Utils_Tuple3(
			A2($author$project$Schema$param, a, m.m),
			A2($author$project$Schema$param, a, m.az),
			A2($author$project$Model$isOrbit, a, m));
		if (!_v0.a.$) {
			return m.m;
		} else {
			if (!_v0.b.$) {
				var _v1 = _v0.a;
				return m.az;
			} else {
				if (_v0.c) {
					var _v2 = _v0.a;
					var _v3 = _v0.b;
					return m.bK;
				} else {
					var _v4 = _v0.a;
					var _v5 = _v0.b;
					return m.bU;
				}
			}
		}
	});
var $author$project$Protocol$AskSchema = function (a) {
	return {$: 1, a: a};
};
var $author$project$Protocol$Describe = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Protocol$Hello = {$: 0};
var $author$project$Model$Silent = {$: 4};
var $author$project$Protocol$Since = function (a) {
	return {$: 5, a: a};
};
var $author$project$Pace$Yielded = 1;
var $author$project$Model$connecting = F4(
	function (timedOut, silent, go, m) {
		return timedOut ? silent : (_Utils_eq(m.f, $elm$core$Maybe$Nothing) ? go : _Utils_Tuple2(m, _List_Nil));
	});
var $author$project$Model$NoAnswer = function (a) {
	return {$: 4, a: a};
};
var $author$project$Pace$answerTimeoutMs = 1000;
var $author$project$Flow$Fresh = {$: 0};
var $author$project$Flow$GaveUp = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Flow$Reopened = function (a) {
	return {$: 3, a: a};
};
var $author$project$Flow$Resent = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Flow$busyUnit = 5;
var $author$project$Flow$expire = F3(
	function (now, ms, _v0) {
		var f0 = _v0;
		var late = function (at) {
			return _Utils_cmp(
				$elm$time$Time$posixToMillis(now) - $elm$time$Time$posixToMillis(at),
				ms) > -1;
		};
		var f = _Utils_update(
			f0,
			{
				i: A2(
					$elm$core$Dict$filter,
					F2(
						function (_v4, was) {
							return (!late(was.K)) || ((!was.aF) && (_Utils_cmp(
								$elm$time$Time$posixToMillis(now) - $elm$time$Time$posixToMillis(was.K),
								$author$project$Flow$busyUnit * ms) < 0));
						}),
					f0.i)
			});
		var _v1 = f.w;
		if (_v1.$ === 1) {
			var _v2 = f.bh;
			if (!_v2.$) {
				var until = _v2.a;
				return (_Utils_cmp(
					$elm$time$Time$posixToMillis(now),
					$elm$time$Time$posixToMillis(until)) > -1) ? A2(
					$elm$core$Tuple$mapSecond,
					$author$project$Flow$Reopened,
					A2(
						$author$project$Flow$next,
						now,
						_Utils_update(
							f,
							{bh: $elm$core$Maybe$Nothing}))) : _Utils_Tuple2(f, $author$project$Flow$Fresh);
			} else {
				return _Utils_Tuple2(f, $author$project$Flow$Fresh);
			}
		} else {
			var s = _v1.a;
			if (!late(s.K)) {
				return _Utils_Tuple2(f, $author$project$Flow$Fresh);
			} else {
				if (s.bT && (_Utils_cmp(
					$elm$time$Time$posixToMillis(now) - $elm$time$Time$posixToMillis(s.K),
					$author$project$Flow$busyUnit * ms) < 0)) {
					return _Utils_Tuple2(f, $author$project$Flow$Fresh);
				} else {
					if (!s.bT) {
						var e = A2(
							$elm$core$Maybe$withDefault,
							s.g,
							A2(
								$elm$core$Maybe$map,
								$elm$core$Tuple$second,
								A2(
									$elm$core$Dict$get,
									$author$project$Flow$keyOf(s.g),
									f.k)));
						return _Utils_Tuple2(
							_Utils_update(
								f,
								{
									k: A2(
										$elm$core$Dict$remove,
										$author$project$Flow$keyOf(s.g),
										f.k),
									w: $elm$core$Maybe$Just(
										_Utils_update(
											s,
											{K: now, g: e, bT: true}))
								}),
							A2(
								$author$project$Flow$Resent,
								$author$project$Flow$command(s.g),
								$author$project$Flow$command(e)));
					} else {
						var _v3 = A2(
							$author$project$Flow$next,
							now,
							_Utils_update(
								f,
								{w: $elm$core$Maybe$Nothing}));
						var after = _v3.a;
						var n = _v3.b;
						return _Utils_Tuple2(
							after,
							A2(
								$author$project$Flow$GaveUp,
								$author$project$Flow$command(s.g),
								n));
					}
				}
			}
		}
	});
var $author$project$Model$removeFirst = F2(
	function (x, xs) {
		if (xs.b) {
			var y = xs.a;
			var rest = xs.b;
			return _Utils_eq(y, x) ? rest : A2(
				$elm$core$List$cons,
				y,
				A2($author$project$Model$removeFirst, x, rest));
		} else {
			return _List_Nil;
		}
	});
var $author$project$Flow$untaken = F3(
	function (now, ms, _v0) {
		var f = _v0;
		return A2(
			$elm$core$List$map,
			function ($) {
				return $.g;
			},
			A2(
				$elm$core$List$filter,
				function (was) {
					return (was.aF === 1) && (_Utils_cmp(
						$elm$time$Time$posixToMillis(now) - $elm$time$Time$posixToMillis(was.K),
						ms) > -1);
				},
				$elm$core$Dict$values(f.i)));
	});
var $author$project$Model$Untaken = function (a) {
	return {$: 6, a: a};
};
var $author$project$Model$shown = F2(
	function (a, m) {
		return A2(
			$elm$core$Dict$get,
			$author$project$Addr$key(a),
			m.G);
	});
var $author$project$Model$untakenSet = F2(
	function (e, m) {
		if (!e.$) {
			var a = e.a;
			var v = e.b;
			var kept = function () {
				var _v1 = _Utils_Tuple2(
					v,
					A2($author$project$Model$shown, a, m));
				_v1$2:
				while (true) {
					if (!_v1.b.$) {
						switch (_v1.a.$) {
							case 0:
								var x = _v1.a.a;
								var r = _v1.b.a;
								var stepOf = A2(
									$elm$core$Maybe$withDefault,
									0,
									A2(
										$elm$core$Maybe$map,
										function ($) {
											return $.gs;
										},
										A2(
											$author$project$Schema$param,
											a,
											A2($author$project$Model$schemaOf, a, m))));
								return _Utils_cmp(
									$elm$core$Basics$abs(x - r.aU),
									A2(
										$elm$core$Basics$max,
										stepOf / 2,
										0.0001 * A2(
											$elm$core$Basics$max,
											1,
											$elm$core$Basics$abs(x)))) > 0;
							case 2:
								var i = _v1.a.a;
								var r = _v1.b.a;
								return !_Utils_eq(
									$author$project$Protocol$optIndexToInt(i),
									r.aU);
							default:
								break _v1$2;
						}
					} else {
						if (_v1.a.$ === 1) {
							break _v1$2;
						} else {
							var _v2 = _v1.b;
							return false;
						}
					}
				}
				return false;
			}();
			return (kept && (!A2(
				$elm$core$Dict$member,
				$author$project$Addr$key(a),
				m.l))) ? A2(
				$author$project$Model$keep,
				$author$project$Model$Untaken(
					A2($author$project$Protocol$Set, a, v)),
				_Utils_update(
					m,
					{
						l: A3(
							$elm$core$Dict$insert,
							$author$project$Addr$key(a),
							'NOT TAKEN: THE UNIT KEPT ITS VALUE',
							m.l)
					})) : m;
		} else {
			var c = e.a;
			var to = e.b;
			var made = A2(
				$elm$core$Dict$member,
				$author$project$Protocol$cellKey(c),
				m.ac);
			var dest = A2(
				$elm$core$Maybe$withDefault,
				'',
				$elm$core$List$head(
					$elm$core$List$reverse(
						A2(
							$elm$core$String$split,
							':',
							$author$project$Protocol$cellKey(c)))));
			return (_Utils_eq(
				made,
				_Utils_eq(to, $author$project$Protocol$RouteOff)) && (!A2($elm$core$Dict$member, dest, m.l))) ? A2(
				$author$project$Model$keep,
				$author$project$Model$Untaken(
					A2($author$project$Protocol$SetRoute, c, to)),
				_Utils_update(
					m,
					{
						l: A3($elm$core$Dict$insert, dest, 'NOT TAKEN: THE ROUTE IS AS IT WAS', m.l)
					})) : m;
		}
	});
var $author$project$Model$expire = function (m0) {
	var m = A3(
		$elm$core$List$foldl,
		$author$project$Model$untakenSet,
		m0,
		A3($author$project$Flow$untaken, m0.t, $author$project$Pace$answerTimeoutMs, m0.c));
	var _v0 = A3($author$project$Flow$expire, m.t, $author$project$Pace$answerTimeoutMs, m.c);
	var flow = _v0.a;
	var ex = _v0.b;
	var dropped = function (c) {
		return _Utils_update(
			m,
			{
				e: A2($author$project$Model$removeFirst, c, m.e),
				c: flow
			});
	};
	switch (ex.$) {
		case 0:
			return _Utils_Tuple2(
				_Utils_update(
					m,
					{c: flow}),
				_List_Nil);
		case 1:
			var old = ex.a;
			var _new = ex.b;
			return _Utils_Tuple2(
				dropped(old),
				_List_fromArray(
					[_new]));
		case 2:
			var old = ex.a;
			var next = ex.b;
			return _Utils_Tuple2(
				A2(
					$author$project$Model$keep,
					$author$project$Model$NoAnswer(old),
					dropped(old)),
				$author$project$Model$maybeList(next));
		default:
			var next = ex.a;
			return _Utils_Tuple2(
				_Utils_update(
					m,
					{c: flow}),
				$author$project$Model$maybeList(next));
	}
};
var $elm$core$Tuple$mapFirst = F2(
	function (func, _v0) {
		var x = _v0.a;
		var y = _v0.b;
		return _Utils_Tuple2(
			func(x),
			y);
	});
var $author$project$Pace$lateMs = 250;
var $author$project$Pace$next = F2(
	function (gapMs, pace) {
		if (!pace) {
			return (_Utils_cmp(gapMs, $author$project$Pace$lateMs) > 0) ? 1 : 0;
		} else {
			return 0;
		}
	});
var $author$project$Pace$haltMs = 3000;
var $author$project$Pace$stalled = F3(
	function (now, asked, heard) {
		return A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				function (at) {
					return _Utils_cmp(
						$elm$time$Time$posixToMillis(now) - A2(
							$elm$core$Basics$max,
							$elm$time$Time$posixToMillis(at),
							$elm$time$Time$posixToMillis(heard)),
						$author$project$Pace$haltMs) > -1;
				},
				asked));
	});
var $author$project$Pace$timedOut = F2(
	function (now, asked) {
		return A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				function (at) {
					return _Utils_cmp(
						$elm$time$Time$posixToMillis(now) - $elm$time$Time$posixToMillis(at),
						$author$project$Pace$answerTimeoutMs) > -1;
				},
				asked));
	});
var $author$project$Model$tick = F2(
	function (t, m0) {
		var m = _Utils_update(
			m0,
			{
				t: t,
				bL: A2(
					$author$project$Pace$next,
					$elm$time$Time$posixToMillis(t) - $elm$time$Time$posixToMillis(m0.t),
					m0.bL)
			});
		var ask = function (c) {
			return _Utils_Tuple2(
				_Utils_update(
					m,
					{
						f: $elm$core$Maybe$Just(t),
						av: false,
						q: m.q + 1
					}),
				_List_fromArray(
					[c]));
		};
		if ((!_Utils_eq(
			m.f_,
			$elm$core$Maybe$Just(0))) || (m.bL === 1)) {
			return _Utils_Tuple2(m, _List_Nil);
		} else {
			var timedOut = A2($author$project$Pace$timedOut, t, m.f);
			var stalled = A3($author$project$Pace$stalled, t, m.f, m.cn);
			var silent = _Utils_Tuple2(
				_Utils_update(
					m,
					{
						f: $elm$core$Maybe$Nothing,
						b: $author$project$Model$Halted($author$project$Model$Silent)
					}),
				_List_Nil);
			var shut = A2(
				$elm$core$Maybe$withDefault,
				false,
				A2(
					$elm$core$Maybe$map,
					function (u) {
						return _Utils_cmp(
							$elm$time$Time$posixToMillis(t),
							$elm$time$Time$posixToMillis(u)) < 0;
					},
					m.bb));
			var _v0 = m.b;
			switch (_v0.$) {
				case 5:
					return _Utils_Tuple2(m, _List_Nil);
				case 4:
					var _v1 = $author$project$Model$expire(m);
					var mf = _v1.a;
					var window = _v1.b;
					if (shut) {
						return _Utils_Tuple2(mf, window);
					} else {
						var again = _Utils_Tuple2(
							_Utils_update(
								mf,
								{
									f: $elm$core$Maybe$Just(t),
									av: false,
									q: mf.q + 1,
									bd: _List_Nil
								}),
							_Utils_ap(
								window,
								_Utils_ap(
									mf.bd,
									_List_fromArray(
										[
											$author$project$Protocol$Since(mf.aL)
										]))));
						return (!mf.q) ? again : ((timedOut && ((mf.q === 1) && (!mf.av))) ? again : (timedOut ? A2(
							$elm$core$Tuple$mapFirst,
							function (fresh) {
								return _Utils_update(
									fresh,
									{
										e: A2(
											$elm$core$List$filter,
											function (command) {
												return !_Utils_eq(
													$author$project$Model$askedBy(command),
													$author$project$Model$AskedSince);
											},
											fresh.e),
										q: 1
									});
							},
							again) : _Utils_Tuple2(mf, window)));
					}
				case 0:
					return shut ? _Utils_Tuple2(m, _List_Nil) : A4(
						$author$project$Model$connecting,
						stalled,
						silent,
						ask($author$project$Protocol$Hello),
						m);
				case 1:
					var s = _v0.a;
					return shut ? _Utils_Tuple2(m, _List_Nil) : A4(
						$author$project$Model$connecting,
						stalled,
						silent,
						ask(
							$author$project$Protocol$AskSchema(s)),
						m);
				case 2:
					return timedOut ? _Utils_Tuple2(
						$author$project$Model$recallMissed(m),
						_List_Nil) : _Utils_Tuple2(m, _List_Nil);
				default:
					var s = _v0.a;
					var n = _v0.c;
					return shut ? _Utils_Tuple2(m, _List_Nil) : A4(
						$author$project$Model$connecting,
						stalled,
						silent,
						ask(
							A2($author$project$Protocol$Describe, s, n)),
						m);
			}
		}
	});
var $author$project$Model$stepIn = F2(
	function (msg, m) {
		switch (msg.$) {
			case 0:
				var l = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						$author$project$Model$init,
						{
							P: m.P,
							f_: $elm$core$Maybe$Just(l),
							aw: m.aw,
							t: m.t,
							ad: $author$project$Model$nextSeat(m.ad),
							gD: m.gD
						}),
					_List_Nil);
			case 17:
				return _Utils_Tuple2(
					_Utils_update(
						m,
						{P: _List_Nil, aw: 0}),
					_List_Nil);
			case 18:
				var why = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Model$keep,
						$author$project$Model$Declined(why),
						m),
					_List_Nil);
			case 2:
				var t = msg.a;
				return A2(
					$elm$core$Tuple$mapSecond,
					$elm$core$List$map($author$project$Model$Say),
					A2($author$project$Model$tick, t, m));
			case 1:
				var raw = msg.a;
				return A3(
					$author$project$Model$line,
					raw,
					$author$project$Protocol$parse(raw),
					_Utils_update(
						m,
						{cn: m.t}));
			case 3:
				var a = msg.a;
				var v = msg.b;
				return A2(
					$elm$core$Tuple$mapSecond,
					$elm$core$List$map($author$project$Model$Say),
					A3($author$project$Model$edit, a, v, m));
			case 4:
				var a = msg.a;
				var i = msg.b;
				var _v1 = A4(
					$author$project$Schema$optionName,
					m.V,
					a,
					i,
					A2($author$project$Model$schemaOf, a, m));
				if (!_v1.$) {
					return A2(
						$elm$core$Tuple$mapSecond,
						$elm$core$List$map($author$project$Model$Say),
						A3(
							$author$project$Model$edit,
							a,
							$author$project$Protocol$Index(i),
							m));
				} else {
					return _Utils_Tuple2(m, _List_Nil);
				}
			case 5:
				var p = msg.a;
				return _Utils_eq(m.b, $author$project$Model$Following) ? _Utils_Tuple2(
					m,
					_List_fromArray(
						[
							$author$project$Model$Say(
							$author$project$Protocol$Follow(p))
						])) : _Utils_Tuple2(m, _List_Nil);
			case 6:
				var v = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						m,
						{
							gD: $elm$core$Maybe$Just(v)
						}),
					_List_Nil);
			case 7:
				var r = msg.a;
				return _Utils_Tuple2(
					A2($author$project$Model$recalled, r, m),
					_List_Nil);
			case 8:
				return _Utils_Tuple2(
					$author$project$Model$recallMissed(m),
					_List_Nil);
			case 9:
				var l = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Model$keep,
						$author$project$Model$Unsent(l),
						m),
					_List_Nil);
			case 10:
				var c = msg.a;
				var to = msg.b;
				return $author$project$Model$readingPage(m) ? _Utils_Tuple2(
					A2(
						$author$project$Model$holdHand,
						A2($author$project$Flow$RouteOf, c, to),
						m),
					_List_Nil) : ($author$project$Model$takesEdits(m) ? A3(
					$elm$core$Tuple$mapBoth,
					function (flow) {
						return _Utils_update(
							m,
							{c: flow});
					},
					A2(
						$elm$core$Basics$composeR,
						$author$project$Model$maybeList,
						$elm$core$List$map($author$project$Model$Say)),
					A3(
						$author$project$Flow$want,
						m.t,
						A2($author$project$Flow$RouteOf, c, to),
						m.c)) : _Utils_Tuple2(m, _List_Nil));
			case 11:
				return A2($author$project$Model$projectCommand, $author$project$Protocol$ListProjects, m);
			case 12:
				return A2($author$project$Model$projectCommand, $author$project$Protocol$SaveProject, m);
			case 13:
				var n = msg.a;
				return A2(
					$author$project$Model$projectCommand,
					$author$project$Protocol$SaveProjectAs(n),
					m);
			case 14:
				var id = msg.a;
				var g = msg.b;
				var over = msg.c;
				return A2(
					$author$project$Model$projectCommand,
					A3($author$project$Protocol$LoadProject, id, g, over),
					m);
			case 15:
				var c = msg.a;
				return A2($author$project$Model$mapCommand, c, m);
			default:
				var c = msg.a;
				return A2(
					$author$project$Model$projectCommand,
					$author$project$Protocol$OrbitCmd(c),
					m);
		}
	});
var $author$project$Model$step = F2(
	function (msg, m) {
		var _v0 = function (_v1) {
			var mi = _v1.a;
			var ws = _v1.b;
			return A2(
				$elm$core$Tuple$mapSecond,
				function (more) {
					return _Utils_ap(ws, more);
				},
				$author$project$Model$handsGo(mi));
		}(
			A2($author$project$Model$stepIn, msg, m));
		var m1 = _v0.a;
		var wishes = _v0.b;
		var _v2 = A2($author$project$Model$effectsOf, wishes, m1);
		var m2 = _v2.a;
		var effects = _v2.b;
		return $author$project$Model$released(
			A3($author$project$Model$sending, m, m2, effects));
	});
var $author$project$Model$updateAll = F2(
	function (msgs, model) {
		var _v0 = A3(
			$elm$core$List$foldl,
			F2(
				function (msg, _v1) {
					var acc = _v1.a;
					var es = _v1.b;
					return A2(
						$elm$core$Tuple$mapSecond,
						function (more) {
							return _Utils_ap(es, more);
						},
						A2($author$project$Model$step, msg, acc));
				}),
			_Utils_Tuple2(model, _List_Nil),
			msgs);
		var m = _v0.a;
		var effects = _v0.b;
		var lines = A2(
			$elm$core$List$filterMap,
			function (e) {
				switch (e.$) {
					case 0:
						var o = e.a;
						return $elm$core$Maybe$Just(
							$author$project$Protocol$outgoingLine(o));
					case 1:
						return $elm$core$Maybe$Nothing;
					default:
						return $elm$core$Maybe$Nothing;
				}
			},
			effects);
		return _Utils_Tuple2(
			m,
			$elm$core$Platform$Cmd$batch(
				_Utils_ap(
					A2($elm$core$List$map, $author$project$Model$opening, msgs),
					_Utils_ap(
						A2($elm$core$List$filterMap, $author$project$Model$run, effects),
						$elm$core$List$isEmpty(lines) ? _List_Nil : _List_fromArray(
							[
								$author$project$Transport$send(lines)
							])))));
	});
var $author$project$Model$update = function (msg) {
	return $author$project$Model$updateAll(
		_List_fromArray(
			[msg]));
};
var $author$project$Main$closing = F4(
	function (app, panel, cmd, given) {
		if (!given.$) {
			var link = given.a;
			var _v1 = A2(
				$author$project$Model$update,
				$author$project$Model$LinkChanged(
					$author$project$Transport$parseLink(link)),
				app.U);
			var unit = _v1.a;
			var more = _v1.b;
			return _Utils_Tuple2(
				_Utils_update(
					app,
					{
						bM: A2($author$project$View$EnginePage$follow, unit, app.bM),
						ab: $author$project$Main$NoPanel,
						U: unit
					}),
				$elm$core$Platform$Cmd$batch(
					_List_fromArray(
						[
							cmd,
							A2($elm$core$Platform$Cmd$map, $author$project$Main$Unit, more)
						])));
		} else {
			return _Utils_Tuple2(
				_Utils_update(
					app,
					{ab: panel}),
				cmd);
		}
	});
var $author$project$Ui$Tokens$name = function (t) {
	if (!t) {
		return 'day';
	} else {
		return 'night';
	}
};
var $author$project$Update$Types$Latest = 0;
var $author$project$Update$Types$Older = 3;
var $author$project$Update$Types$OtherBuild = 1;
var $author$project$Update$Types$Same = 2;
var $author$project$Update$Types$Unknown = 4;
var $author$project$Update$Read$trimPlus = function (text) {
	return A2($elm$core$String$endsWith, '+', text) ? A2($elm$core$String$dropRight, 1, text) : text;
};
var $author$project$Update$Read$parseVersion = function (text) {
	var _v0 = $elm$core$String$words(
		$author$project$Update$Read$trimPlus(text));
	if (!_v0.b) {
		return $elm$core$Maybe$Nothing;
	} else {
		if (!_v0.b.b) {
			return $elm$core$Maybe$Nothing;
		} else {
			if (!_v0.b.b.b) {
				var numbers = _v0.a;
				var _v1 = _v0.b;
				var build = _v1.a;
				var _v2 = A2(
					$elm$core$List$map,
					$elm$core$String$toInt,
					A2($elm$core$String$split, '.', numbers));
				if ((((((_v2.b && (!_v2.a.$)) && _v2.b.b) && (!_v2.b.a.$)) && _v2.b.b.b) && (!_v2.b.b.a.$)) && (!_v2.b.b.b.b)) {
					var major = _v2.a.a;
					var _v3 = _v2.b;
					var minor = _v3.a.a;
					var _v4 = _v3.b;
					var patch = _v4.a.a;
					return $elm$core$Maybe$Just(
						{fk: build, dc: major, dk: minor, dr: patch});
				} else {
					return $elm$core$Maybe$Nothing;
				}
			} else {
				var _v5 = _v0.b;
				var _v6 = _v5.b;
				return $elm$core$Maybe$Nothing;
			}
		}
	}
};
var $author$project$Update$Read$offer = F2(
	function (unit, release) {
		var _v0 = _Utils_Tuple2(
			A2($elm$core$Maybe$andThen, $author$project$Update$Read$parseVersion, unit.fk),
			$author$project$Update$Read$parseVersion(release.b5));
		if (_v0.a.$ === 1) {
			var _v2 = _v0.a;
			return 4;
		} else {
			if (!_v0.b.$) {
				var have = _v0.a.a;
				var want = _v0.b.a;
				var _v1 = A2(
					$elm$core$Basics$compare,
					_Utils_Tuple3(want.dc, want.dk, want.dr),
					_Utils_Tuple3(have.dc, have.dk, have.dr));
				switch (_v1) {
					case 2:
						return 0;
					case 0:
						return 3;
					default:
						return _Utils_eq(want.fk, have.fk) ? 2 : 1;
				}
			} else {
				var _v3 = _v0.b;
				return 4;
			}
		}
	});
var $author$project$Update$Read$offerFor = F2(
	function (unitBuild, version) {
		return A2(
			$author$project$Update$Read$offer,
			{
				b7: $elm$core$Maybe$Nothing,
				dT: $elm$core$Maybe$Nothing,
				fk: $elm$core$Maybe$Just(
					A3($elm$core$String$replace, '-', ' ', unitBuild)),
				er: false,
				dy: $elm$core$Maybe$Nothing,
				U: $elm$core$Maybe$Nothing
			},
			{ff: '', fg: '', fh: 0, fi: '', dR: 0, d5: 0, dx: '', dB: 0, b5: version});
	});
var $author$project$Main$opening = F2(
	function (app, _v0) {
		var panel = _v0.a;
		var cmd = _v0.b;
		var _v1 = app.ab;
		switch (_v1.$) {
			case 0:
				return _Utils_Tuple2(
					_Utils_update(
						app,
						{ab: panel}),
					cmd);
			case 1:
				return _Utils_Tuple2(app, $elm$core$Platform$Cmd$none);
			default:
				return _Utils_Tuple2(app, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Main$storeTheme = _Platform_outgoingPort('storeTheme', $elm$json$Json$Encode$string);
var $author$project$Tape$Types$Garbled = function (a) {
	return {$: 10, a: a};
};
var $elm$json$Json$Decode$andThen = _Json_andThen;
var $author$project$Tape$Types$Begun = function (a) {
	return {$: 0, a: a};
};
var $author$project$Tape$Types$Converted = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Tape$Types$Ended = function (a) {
	return {$: 8, a: a};
};
var $author$project$Tape$Types$FactoryRead = function (a) {
	return {$: 9, a: a};
};
var $author$project$Tape$Types$Line = function (a) {
	return {$: 6, a: a};
};
var $author$project$Tape$Types$LinkLost = {$: 7};
var $author$project$Tape$Types$Loaded = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Tape$Types$PickCancelled = {$: 2};
var $author$project$Tape$Types$Picked = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Types$PlayEnded = {$: 5};
var $author$project$Tape$Report$Trapped = {$: 15};
var $author$project$Tape$Report$UnknownStatus = function (a) {
	return {$: 16, a: a};
};
var $elm$json$Json$Decode$int = _Json_decodeInt;
var $elm$core$Result$mapError = F2(
	function (f, result) {
		if (!result.$) {
			var v = result.a;
			return $elm$core$Result$Ok(v);
		} else {
			var e = result.a;
			return $elm$core$Result$Err(
				f(e));
		}
	});
var $author$project$Tape$Report$BadArgs = {$: 9};
var $author$project$Tape$Report$BadRange = {$: 10};
var $author$project$Tape$Report$BadRate = {$: 1};
var $author$project$Tape$Report$BadText = {$: 12};
var $author$project$Tape$Report$NoCycles = {$: 7};
var $author$project$Tape$Report$NoSound = {$: 4};
var $author$project$Tape$Report$NoWav = {$: 11};
var $author$project$Tape$Report$NotAudio = {$: 2};
var $author$project$Tape$Report$NotWav = {$: 0};
var $author$project$Tape$Report$Resample = {$: 6};
var $author$project$Tape$Report$TooBig = {$: 8};
var $author$project$Tape$Report$TooShort = {$: 5};
var $author$project$Tape$Report$Unwritten = {$: 13};
var $author$project$Tape$Report$WavTooBig = {$: 3};
var $author$project$Tape$Report$WavetableTooLong = {$: 14};
var $author$project$Tape$Report$problemOf = function (status) {
	var _v0 = -status;
	switch (_v0) {
		case 1:
			return $author$project$Tape$Report$NotWav;
		case 2:
			return $author$project$Tape$Report$BadRate;
		case 3:
			return $author$project$Tape$Report$NotAudio;
		case 4:
			return $author$project$Tape$Report$WavTooBig;
		case 5:
			return $author$project$Tape$Report$NoSound;
		case 6:
			return $author$project$Tape$Report$TooShort;
		case 7:
			return $author$project$Tape$Report$Resample;
		case 8:
			return $author$project$Tape$Report$NoCycles;
		case 9:
			return $author$project$Tape$Report$TooBig;
		case 10:
			return $author$project$Tape$Report$BadArgs;
		case 11:
			return $author$project$Tape$Report$BadRange;
		case 12:
			return $author$project$Tape$Report$NoWav;
		case 13:
			return $author$project$Tape$Report$BadText;
		case 14:
			return $author$project$Tape$Report$Unwritten;
		case 15:
			return $author$project$Tape$Report$WavetableTooLong;
		default:
			return $author$project$Tape$Report$UnknownStatus(status);
	}
};
var $author$project$Tape$Wire$answer = function (parse) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$map,
				function (detail) {
					return $elm$core$Result$Err(
						{fu: detail, gh: $author$project$Tape$Report$Trapped});
				},
				A2($elm$json$Json$Decode$field, 'trapped', $elm$json$Json$Decode$string)),
				A3(
				$elm$json$Json$Decode$map2,
				F2(
					function (status, report) {
						return (!status) ? A2(
							$elm$core$Result$mapError,
							function (why) {
								return {
									fu: 'a report it can\'t read: ' + why,
									gh: $author$project$Tape$Report$UnknownStatus(0)
								};
							},
							parse(report)) : $elm$core$Result$Err(
							{
								fu: report,
								gh: $author$project$Tape$Report$problemOf(status)
							});
					}),
				A2($elm$json$Json$Decode$field, 'status', $elm$json$Json$Decode$int),
				A2($elm$json$Json$Decode$field, 'report', $elm$json$Json$Decode$string))
			]));
};
var $elm$json$Json$Decode$fail = _Json_fail;
var $author$project$Tape$Reply$Ack = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Reply$Busy = {$: 4};
var $author$project$Tape$Reply$Done = {$: 3};
var $author$project$Tape$Reply$LsLine = function (a) {
	return {$: 6, a: a};
};
var $author$project$Tape$Reply$LsRefused = function (a) {
	return {$: 7, a: a};
};
var $author$project$Tape$Reply$NotInBuild = {$: 9};
var $author$project$Tape$Reply$Present = {$: 1};
var $author$project$Tape$Reply$Ready = {$: 0};
var $author$project$Tape$Card$Refusal = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Reply$Refused = function (a) {
	return {$: 5, a: a};
};
var $author$project$Tape$Card$RmNotInBuild = {$: 3};
var $author$project$Tape$Reply$RmRefused = function (a) {
	return {$: 8, a: a};
};
var $author$project$Tape$Card$RmUsage = {$: 4};
var $author$project$Tape$Reply$Unexpected = function (a) {
	return {$: 9, a: a};
};
var $author$project$Tape$Reply$Usage = {$: 10};
var $author$project$Tape$Reply$inRange = F3(
	function (low, high, value) {
		return ((_Utils_cmp(value, low) > -1) && (_Utils_cmp(value, high) < 1)) ? $elm$core$Maybe$Just(value) : $elm$core$Maybe$Nothing;
	});
var $author$project$Tape$Reply$ack = function (digits) {
	return ((digits !== '') && (($elm$core$String$length(digits) <= 10) && A2($elm$core$String$all, $elm$core$Char$isDigit, digits))) ? A2(
		$elm$core$Maybe$andThen,
		A2($author$project$Tape$Reply$inRange, 0, 4294967295),
		$elm$core$String$toInt(digits)) : $elm$core$Maybe$Nothing;
};
var $author$project$Tape$Card$OtherFile = {$: 1};
var $author$project$Tape$Card$SourceFile = function (a) {
	return {$: 0, a: a};
};
var $author$project$Tape$Report$Stem = $elm$core$Basics$identity;
var $elm$core$Char$isHexDigit = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return ((48 <= code) && (code <= 57)) || (((65 <= code) && (code <= 70)) || ((97 <= code) && (code <= 102)));
};
var $elm$core$String$toUpper = _String_toUpper;
var $author$project$Tape$Report$stemFrom = function (digits) {
	return (($elm$core$String$length(digits) === 8) && A2($elm$core$String$all, $elm$core$Char$isHexDigit, digits)) ? $elm$core$Maybe$Just(
		$elm$core$String$toUpper(digits)) : $elm$core$Maybe$Nothing;
};
var $author$project$Tape$Card$entryLine = function (line) {
	var _v0 = $elm$core$String$words(line);
	if (!_v0.b) {
		return $elm$core$Maybe$Nothing;
	} else {
		if (!_v0.b.b) {
			return $elm$core$Maybe$Nothing;
		} else {
			if (!_v0.b.b.b) {
				var name = _v0.a;
				var _v1 = _v0.b;
				var size = _v1.a;
				return ((size !== '') && (($elm$core$String$length(size) <= 10) && (A2($elm$core$String$all, $elm$core$Char$isDigit, size) && A2($elm$core$String$contains, '.', name)))) ? A2(
					$elm$core$Maybe$map,
					function (bytes) {
						var _v2 = _Utils_Tuple2(
							A2($elm$core$String$endsWith, '.SRC', name) && ($elm$core$String$length(name) === 12),
							$author$project$Tape$Report$stemFrom(
								A2($elm$core$String$left, 8, name)));
						if (_v2.a) {
							if (!_v2.b.$) {
								var stem = _v2.b.a;
								return $author$project$Tape$Card$SourceFile(
									{dU: bytes, eV: stem});
							} else {
								var _v3 = _v2.b;
								return $author$project$Tape$Card$OtherFile;
							}
						} else {
							return $author$project$Tape$Card$OtherFile;
						}
					},
					$elm$core$String$toInt(size)) : $elm$core$Maybe$Nothing;
			} else {
				var _v4 = _v0.b;
				var _v5 = _v4.b;
				return $elm$core$Maybe$Nothing;
			}
		}
	}
};
var $author$project$Tape$Card$LsOther = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Card$NoFolder = {$: 0};
var $author$project$Tape$Card$lsError = function (why) {
	if (why === 'FILE NOT FOUND') {
		return $author$project$Tape$Card$NoFolder;
	} else {
		return $author$project$Tape$Card$LsOther(why);
	}
};
var $author$project$Tape$Reply$Aborted = {$: 3};
var $author$project$Tape$Reply$BadCrc = {$: 6};
var $author$project$Tape$Reply$BadData = {$: 4};
var $author$project$Tape$Reply$ChunkCrc = {$: 8};
var $author$project$Tape$Reply$Damaged = {$: 7};
var $author$project$Tape$Reply$Other = function (a) {
	return {$: 11, a: a};
};
var $author$project$Tape$Reply$Stalled = {$: 2};
var $author$project$Tape$Reply$Timeout = {$: 1};
var $author$project$Tape$Reply$TooBig = {$: 0};
var $author$project$Tape$Reply$TooLong = {$: 5};
var $author$project$Tape$Reply$putError = function (message) {
	switch (message) {
		case 'over 1 MiB':
			return $author$project$Tape$Reply$TooBig;
		case 'timeout':
			return $author$project$Tape$Reply$Timeout;
		case 'no block for 500 ms':
			return $author$project$Tape$Reply$Stalled;
		case 'aborted':
			return $author$project$Tape$Reply$Aborted;
		case 'bad data line':
			return $author$project$Tape$Reply$BadData;
		case 'more data than its size':
			return $author$project$Tape$Reply$TooLong;
		case 'CRC mismatch':
			return $author$project$Tape$Reply$BadCrc;
		case 'damaged':
			return $author$project$Tape$Reply$Damaged;
		case 'chunk':
			return $author$project$Tape$Reply$ChunkCrc;
		default:
			return $author$project$Tape$Reply$Other(message);
	}
};
var $author$project$Tape$Card$InUse = {$: 2};
var $author$project$Tape$Card$NotFound = {$: 0};
var $author$project$Tape$Card$RmOther = function (a) {
	return {$: 5, a: a};
};
var $author$project$Tape$Card$rmError = function (why) {
	switch (why) {
		case 'the open project uses it':
			return $author$project$Tape$Card$Refusal($author$project$Tape$Card$InUse);
		case 'not found':
			return $author$project$Tape$Card$NotFound;
		default:
			return $author$project$Tape$Card$Refusal(
				$author$project$Tape$Card$RmOther(why));
	}
};
var $author$project$Tape$Reply$parse = function (raw) {
	var line = $elm$core$String$trim(raw);
	switch (line) {
		case 'READY':
			return $author$project$Tape$Reply$Ready;
		case 'OK PRESENT':
			return $author$project$Tape$Reply$Present;
		case 'OK':
			return $author$project$Tape$Reply$Done;
		case 'ERR busy':
			return $author$project$Tape$Reply$Busy;
		case 'ERR put is not in this build':
			return $author$project$Tape$Reply$Refused($author$project$Tape$Reply$NotInBuild);
		case 'ERR rm is not in this build':
			return $author$project$Tape$Reply$RmRefused(
				$author$project$Tape$Card$Refusal($author$project$Tape$Card$RmNotInBuild));
		default:
			return A2($elm$core$String$startsWith, 'ACK ', line) ? A2(
				$elm$core$Maybe$withDefault,
				$author$project$Tape$Reply$Unexpected(line),
				A2(
					$elm$core$Maybe$map,
					$author$project$Tape$Reply$Ack,
					$author$project$Tape$Reply$ack(
						A2($elm$core$String$dropLeft, 4, line)))) : (A2($elm$core$String$startsWith, 'ERR put: ', line) ? $author$project$Tape$Reply$Refused(
				$author$project$Tape$Reply$putError(
					A2($elm$core$String$dropLeft, 9, line))) : (A2($elm$core$String$startsWith, 'ERR put takes ', line) ? $author$project$Tape$Reply$Refused($author$project$Tape$Reply$Usage) : (A2($elm$core$String$startsWith, 'ERR rm: ', line) ? $author$project$Tape$Reply$RmRefused(
				$author$project$Tape$Card$rmError(
					A2($elm$core$String$dropLeft, 8, line))) : (A2($elm$core$String$startsWith, 'ERR rm takes ', line) ? $author$project$Tape$Reply$RmRefused(
				$author$project$Tape$Card$Refusal($author$project$Tape$Card$RmUsage)) : (A2($elm$core$String$startsWith, 'ERR ls: ', line) ? $author$project$Tape$Reply$LsRefused(
				$author$project$Tape$Card$lsError(
					A2($elm$core$String$dropLeft, 8, line))) : A2(
				$elm$core$Maybe$withDefault,
				$author$project$Tape$Reply$Unexpected(line),
				A2(
					$elm$core$Maybe$map,
					$author$project$Tape$Reply$LsLine,
					$author$project$Tape$Card$entryLine(line))))))));
	}
};
var $elm$core$Result$andThen = F2(
	function (callback, result) {
		if (!result.$) {
			var value = result.a;
			return callback(value);
		} else {
			var msg = result.a;
			return $elm$core$Result$Err(msg);
		}
	});
var $author$project$Tape$Report$stemText = function (_v0) {
	var stem = _v0;
	return stem;
};
var $author$project$Tape$Card$factoryLine = F2(
	function (line, names) {
		var _v0 = _Utils_Tuple3(
			$author$project$Tape$Report$stemFrom(
				A2($elm$core$String$left, 8, line)),
			A3($elm$core$String$slice, 8, 9, line),
			$elm$core$String$trim(
				A2($elm$core$String$dropLeft, 8, line)));
		if ((!_v0.a.$) && (_v0.b === ' ')) {
			var stem = _v0.a.a;
			var name = _v0.c;
			return $elm$core$Result$Ok(
				A3(
					$elm$core$Dict$insert,
					$author$project$Tape$Report$stemText(stem),
					name,
					names));
		} else {
			return $elm$core$Result$Err('`' + (line + '` isn\'t `<CRC> <NAME>`'));
		}
	});
var $elm$core$String$lines = _String_lines;
var $elm$core$Dict$sizeHelp = F2(
	function (n, dict) {
		sizeHelp:
		while (true) {
			if (dict.$ === -2) {
				return n;
			} else {
				var left = dict.d;
				var right = dict.e;
				var $temp$n = A2($elm$core$Dict$sizeHelp, n + 1, right),
					$temp$dict = left;
				n = $temp$n;
				dict = $temp$dict;
				continue sizeHelp;
			}
		}
	});
var $elm$core$Dict$size = function (dict) {
	return A2($elm$core$Dict$sizeHelp, 0, dict);
};
var $author$project$Tape$Card$parseFactory = function (text) {
	var _v0 = $elm$core$List$reverse(
		A2(
			$elm$core$List$filter,
			$elm$core$Basics$neq(''),
			A2(
				$elm$core$List$map,
				$elm$core$String$trim,
				$elm$core$String$lines(text))));
	if (!_v0.b) {
		return $elm$core$Result$Err('it is empty');
	} else {
		var end = _v0.a;
		var named = _v0.b;
		return A2(
			$elm$core$Result$andThen,
			function (names) {
				return ((!$elm$core$Dict$isEmpty(names)) && _Utils_eq(
					end,
					'END ' + $elm$core$String$fromInt(
						$elm$core$Dict$size(names)))) ? $elm$core$Result$Ok(names) : $elm$core$Result$Err(
					'it has ' + ($elm$core$String$fromInt(
						$elm$core$Dict$size(names)) + (' sources and ends `' + (end + '`'))));
			},
			A3(
				$elm$core$List$foldr,
				function (line) {
					return $elm$core$Result$andThen(
						$author$project$Tape$Card$factoryLine(line));
				},
				$elm$core$Result$Ok($elm$core$Dict$empty),
				named));
	}
};
var $author$project$Tape$Report$Source = function (stem) {
	return function (bytes) {
		return function (crc) {
			return function (name) {
				return function (shape) {
					return function (rate) {
						return function (frames) {
							return function (count) {
								return function (root) {
									return function (period) {
										return function (cost) {
											return function (free) {
												return function (fit) {
													return function (limit) {
														return {dU: bytes, fq: cost, cW: count, fr: crc, fH: fit, d7: frames, fL: free, fZ: limit, a6: name, gg: period, eK: rate, gn: root, gp: shape, eV: stem};
													};
												};
											};
										};
									};
								};
							};
						};
					};
				};
			};
		};
	};
};
var $author$project$Tape$Report$andMap = F2(
	function (value, _function) {
		return A2(
			$elm$core$Result$andThen,
			function (apply) {
				return A2($elm$core$Result$map, apply, value);
			},
			_function);
	});
var $author$project$Tape$Report$text = F2(
	function (key, dict) {
		return A2(
			$elm$core$Result$fromMaybe,
			'no ' + key,
			A2($elm$core$Dict$get, key, dict));
	});
var $author$project$Tape$Report$count = F2(
	function (key, dict) {
		return A2(
			$elm$core$Result$andThen,
			function (value) {
				if ((value !== '') && (($elm$core$String$length(value) <= 10) && A2($elm$core$String$all, $elm$core$Char$isDigit, value))) {
					var _v0 = $elm$core$String$toInt(value);
					if (!_v0.$) {
						var number = _v0.a;
						return (number <= 2147483647) ? $elm$core$Result$Ok(number) : $elm$core$Result$Err('too big: ' + key);
					} else {
						return $elm$core$Result$Err('not a number: ' + key);
					}
				} else {
					return $elm$core$Result$Err('not a number: ' + key);
				}
			},
			A2($author$project$Tape$Report$text, key, dict));
	});
var $author$project$Tape$Report$fields = function (report) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (line, result) {
				return A2(
					$elm$core$Result$andThen,
					function (dict) {
						var _v0 = A2($elm$core$String$indexes, ' ', line);
						if (_v0.b) {
							var at = _v0.a;
							var key = A2($elm$core$String$left, at, line);
							return A2($elm$core$Dict$member, key, dict) ? $elm$core$Result$Err('twice: ' + key) : $elm$core$Result$Ok(
								A3(
									$elm$core$Dict$insert,
									key,
									A2($elm$core$String$dropLeft, at + 1, line),
									dict));
						} else {
							return $elm$core$Result$Err('no value: ' + line);
						}
					},
					result);
			}),
		$elm$core$Result$Ok($elm$core$Dict$empty),
		A2(
			$elm$core$List$filter,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$String$trim,
				$elm$core$Basics$neq('')),
			$elm$core$String$lines(report)));
};
var $author$project$Tape$Report$Streams = {$: 1};
var $author$project$Tape$Report$Whole = {$: 0};
var $author$project$Tape$Report$WontLoad = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Report$BankClosed = 4;
var $author$project$Tape$Report$NeedsRam = 0;
var $author$project$Tape$Report$TooShortToStream = 3;
var $author$project$Tape$Report$WavetableTooBig = 1;
var $author$project$Tape$Report$ZoneSetTooBig = 2;
var $author$project$Tape$Report$loadRefusal = function (dict) {
	var _v0 = A2($elm$core$Dict$get, 'why', dict);
	_v0$5:
	while (true) {
		if (!_v0.$) {
			switch (_v0.a) {
				case 'needs-ram':
					return $elm$core$Result$Ok(0);
				case 'transwave':
					return $elm$core$Result$Ok(1);
				case 'zoneset':
					return $elm$core$Result$Ok(2);
				case 'too-short':
					return $elm$core$Result$Ok(3);
				case 'closed':
					return $elm$core$Result$Ok(4);
				default:
					break _v0$5;
			}
		} else {
			break _v0$5;
		}
	}
	return $elm$core$Result$Err('why: a refusal it knows');
};
var $author$project$Tape$Report$fit = function (dict) {
	var _v0 = A2($elm$core$Dict$get, 'fit', dict);
	_v0$3:
	while (true) {
		if (!_v0.$) {
			switch (_v0.a) {
				case 'whole':
					return $elm$core$Result$Ok($author$project$Tape$Report$Whole);
				case 'streams':
					return $elm$core$Result$Ok($author$project$Tape$Report$Streams);
				case 'refused':
					return A2(
						$elm$core$Result$map,
						$author$project$Tape$Report$WontLoad,
						$author$project$Tape$Report$loadRefusal(dict));
				default:
					break _v0$3;
			}
		} else {
			break _v0$3;
		}
	}
	return $elm$core$Result$Err('fit: whole, streams or refused');
};
var $author$project$Tape$Report$hex8 = F2(
	function (key, dict) {
		return A2(
			$elm$core$Result$andThen,
			function (value) {
				return (($elm$core$String$length(value) === 8) && A2($elm$core$String$all, $elm$core$Char$isHexDigit, value)) ? $elm$core$Result$Ok(
					$elm$core$String$toUpper(value)) : $elm$core$Result$Err('not eight hex digits: ' + key);
			},
			A2($author$project$Tape$Report$text, key, dict));
	});
var $author$project$Tape$Report$name = function (dict) {
	return A2(
		$elm$core$Result$andThen,
		function (value) {
			return ((value !== '') && ($elm$core$String$length(value) <= 16)) ? $elm$core$Result$Ok(value) : $elm$core$Result$Err('a name of 1 to 16');
		},
		A2($author$project$Tape$Report$text, 'name', dict));
};
var $author$project$Tape$Report$positive = F2(
	function (key, dict) {
		return A2(
			$elm$core$Result$andThen,
			function (number) {
				return (number > 0) ? $elm$core$Result$Ok(number) : $elm$core$Result$Err('zero: ' + key);
			},
			A2($author$project$Tape$Report$count, key, dict));
	});
var $author$project$Tape$Report$Plain = 0;
var $author$project$Tape$Report$Transwave = 1;
var $author$project$Tape$Report$shape = function (dict) {
	var _v0 = A2($elm$core$Dict$get, 'shape', dict);
	_v0$2:
	while (true) {
		if (!_v0.$) {
			switch (_v0.a) {
				case 'plain':
					return $elm$core$Result$Ok(0);
				case 'transwave':
					return $elm$core$Result$Ok(1);
				default:
					break _v0$2;
			}
		} else {
			break _v0$2;
		}
	}
	return $elm$core$Result$Err('shape: plain or transwave');
};
var $author$project$Tape$Report$parseSource = function (report) {
	return A2(
		$elm$core$Result$andThen,
		function (dict) {
			return A2(
				$author$project$Tape$Report$andMap,
				A2($author$project$Tape$Report$positive, 'limit', dict),
				A2(
					$author$project$Tape$Report$andMap,
					$author$project$Tape$Report$fit(dict),
					A2(
						$author$project$Tape$Report$andMap,
						A2($author$project$Tape$Report$count, 'free', dict),
						A2(
							$author$project$Tape$Report$andMap,
							A2($author$project$Tape$Report$positive, 'cost', dict),
							A2(
								$author$project$Tape$Report$andMap,
								A2($author$project$Tape$Report$count, 'period', dict),
								A2(
									$author$project$Tape$Report$andMap,
									A2($author$project$Tape$Report$count, 'root', dict),
									A2(
										$author$project$Tape$Report$andMap,
										A2($author$project$Tape$Report$positive, 'count', dict),
										A2(
											$author$project$Tape$Report$andMap,
											A2($author$project$Tape$Report$positive, 'frames', dict),
											A2(
												$author$project$Tape$Report$andMap,
												A2($author$project$Tape$Report$positive, 'rate', dict),
												A2(
													$author$project$Tape$Report$andMap,
													$author$project$Tape$Report$shape(dict),
													A2(
														$author$project$Tape$Report$andMap,
														$author$project$Tape$Report$name(dict),
														A2(
															$author$project$Tape$Report$andMap,
															A2($author$project$Tape$Report$hex8, 'crc', dict),
															A2(
																$author$project$Tape$Report$andMap,
																A2($author$project$Tape$Report$positive, 'bytes', dict),
																A2(
																	$author$project$Tape$Report$andMap,
																	A2(
																		$elm$core$Result$map,
																		$elm$core$Basics$identity,
																		A2($author$project$Tape$Report$hex8, 'stem', dict)),
																	$elm$core$Result$Ok($author$project$Tape$Report$Source)))))))))))))));
		},
		$author$project$Tape$Report$fields(report));
};
var $author$project$Tape$Report$Take = F4(
	function (file, rate, frames, name) {
		return {fF: file, d7: frames, a6: name, eK: rate};
	});
var $elm$core$Result$map3 = F4(
	function (func, ra, rb, rc) {
		if (ra.$ === 1) {
			var x = ra.a;
			return $elm$core$Result$Err(x);
		} else {
			var a = ra.a;
			if (rb.$ === 1) {
				var x = rb.a;
				return $elm$core$Result$Err(x);
			} else {
				var b = rb.a;
				if (rc.$ === 1) {
					var x = rc.a;
					return $elm$core$Result$Err(x);
				} else {
					var c = rc.a;
					return $elm$core$Result$Ok(
						A3(func, a, b, c));
				}
			}
		}
	});
var $author$project$Tape$Report$parseTake = F2(
	function (file, report) {
		return A2(
			$elm$core$Result$andThen,
			function (dict) {
				return A4(
					$elm$core$Result$map3,
					$author$project$Tape$Report$Take(file),
					A2($author$project$Tape$Report$positive, 'rate', dict),
					A2($author$project$Tape$Report$positive, 'frames', dict),
					$author$project$Tape$Report$name(dict));
			},
			$author$project$Tape$Report$fields(report));
	});
var $author$project$Tape$Wire$event = function (op) {
	switch (op) {
		case 'begun':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Tape$Types$Begun,
				A2($elm$json$Json$Decode$field, 'open', $elm$json$Json$Decode$bool));
		case 'picked':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Tape$Types$Picked,
				A2($elm$json$Json$Decode$field, 'file', $elm$json$Json$Decode$string));
		case 'cancelled':
			return $elm$json$Json$Decode$succeed($author$project$Tape$Types$PickCancelled);
		case 'loaded':
			return A2(
				$elm$json$Json$Decode$andThen,
				function (file) {
					return A2(
						$elm$json$Json$Decode$map,
						$author$project$Tape$Types$Loaded(file),
						$author$project$Tape$Wire$answer(
							$author$project$Tape$Report$parseTake(file)));
				},
				A2($elm$json$Json$Decode$field, 'file', $elm$json$Json$Decode$string));
		case 'converted':
			return A3(
				$elm$json$Json$Decode$map2,
				$author$project$Tape$Types$Converted,
				A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$int),
				$author$project$Tape$Wire$answer($author$project$Tape$Report$parseSource));
		case 'played':
			return $elm$json$Json$Decode$succeed($author$project$Tape$Types$PlayEnded);
		case 'line':
			return A2(
				$elm$json$Json$Decode$map,
				A2($elm$core$Basics$composeR, $author$project$Tape$Reply$parse, $author$project$Tape$Types$Line),
				A2($elm$json$Json$Decode$field, 'line', $elm$json$Json$Decode$string));
		case 'lost':
			return $elm$json$Json$Decode$succeed($author$project$Tape$Types$LinkLost);
		case 'ended':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Tape$Types$Ended,
				A2($elm$json$Json$Decode$field, 'link', $elm$json$Json$Decode$string));
		case 'factory':
			return $elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2(
						$elm$json$Json$Decode$map,
						A2(
							$elm$core$Basics$composeR,
							$author$project$Tape$Card$parseFactory,
							A2(
								$elm$core$Basics$composeR,
								$elm$core$Result$mapError(
									function (why) {
										return 'factory-tapes.txt: ' + why;
									}),
								$author$project$Tape$Types$FactoryRead)),
						A2($elm$json$Json$Decode$field, 'text', $elm$json$Json$Decode$string)),
						A2(
						$elm$json$Json$Decode$map,
						A2($elm$core$Basics$composeR, $elm$core$Result$Err, $author$project$Tape$Types$FactoryRead),
						A2($elm$json$Json$Decode$field, 'missing', $elm$json$Json$Decode$string))
					]));
		default:
			var other = op;
			return $elm$json$Json$Decode$fail('no such op: ' + other);
	}
};
var $author$project$Tape$Wire$decode = function (value) {
	var _v0 = A2(
		$elm$json$Json$Decode$decodeValue,
		A2(
			$elm$json$Json$Decode$andThen,
			$author$project$Tape$Wire$event,
			A2($elm$json$Json$Decode$field, 'op', $elm$json$Json$Decode$string)),
		value);
	if (!_v0.$) {
		var decoded = _v0.a;
		return decoded;
	} else {
		var error = _v0.a;
		return $author$project$Tape$Types$Garbled(
			$elm$json$Json$Decode$errorToString(error));
	}
};
var $author$project$Tape$Types$AwaitCard = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Types$Listing = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Tape$Types$SendLine = function (a) {
	return {$: 6, a: a};
};
var $author$project$Tape$Card$Step$waiting = function (_v0) {
	var fields = _v0;
	return _Utils_Tuple2(
		_Utils_update(
			fields,
			{fx: fields.fx + 1}),
		fields.fx + 1);
};
var $author$project$Tape$Card$Free = 0;
var $author$project$Tape$Card$Taken = 1;
var $author$project$Tape$Card$Step$putOut = function (stage) {
	switch (stage.$) {
		case 3:
			var held = stage.a;
			var _v1 = held.gF;
			switch (_v1.$) {
				case 4:
					return true;
				case 0:
					return false;
				case 1:
					return false;
				case 2:
					return false;
				case 3:
					return false;
				default:
					return false;
			}
		case 0:
			return false;
		case 1:
			return false;
		case 2:
			return false;
		default:
			return false;
	}
};
var $author$project$Tape$Card$Step$wire = function (_v0) {
	var fields = _v0;
	var _v1 = _Utils_Tuple3(
		fields.f_,
		fields.fp,
		$author$project$Tape$Card$Step$putOut(fields.b));
	if (((!_v1.a) && (!_v1.b.$)) && (!_v1.c)) {
		var _v2 = _v1.a;
		var _v3 = _v1.b;
		return 0;
	} else {
		return 1;
	}
};
var $author$project$Tape$Card$Step$list = function (model) {
	var _v0 = $author$project$Tape$Card$Step$wire(model);
	if (!_v0) {
		var _v1 = $author$project$Tape$Card$Step$waiting(model);
		var fields = _v1.a;
		var number = _v1.b;
		return _Utils_Tuple2(
			_Utils_update(
				fields,
				{
					fp: A2($author$project$Tape$Types$Listing, number, _List_Nil)
				}),
			_List_fromArray(
				[
					$author$project$Tape$Types$ToJs(
					$author$project$Tape$Types$SendLine('ls tapes')),
					$author$project$Tape$Types$AwaitCard(number)
				]));
	} else {
		return _Utils_Tuple2(model, _List_Nil);
	}
};
var $author$project$Tape$Card$ListNoAnswer = {$: 1};
var $author$project$Tape$Card$Read = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Tape$Card$ReadFailed = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Card$Unknown = function (a) {
	return {$: 4, a: a};
};
var $author$project$Tape$Types$Resyncing = {$: 5};
var $author$project$Tape$Card$Step$resync = function (_v0) {
	var fields = _v0;
	return _Utils_Tuple2(
		_Utils_update(
			fields,
			{fp: $author$project$Tape$Types$Resyncing}),
		_List_fromArray(
			[
				$author$project$Tape$Types$ToJs(
				$author$project$Tape$Types$SendLine('abort'))
			]));
};
var $author$project$Tape$Card$Step$shownOf = function (card) {
	switch (card.$) {
		case 1:
			var shown = card.a;
			return shown;
		case 0:
			return _List_Nil;
		default:
			return _List_Nil;
	}
};
var $author$project$Tape$Card$Step$withCard = F2(
	function (card, _v0) {
		var fields = _v0;
		return _Utils_update(
			fields,
			{fl: card});
	});
var $author$project$Tape$Card$Step$unanswered = F2(
	function (number, model) {
		var fields = model;
		var _v0 = fields.fp;
		switch (_v0.$) {
			case 3:
				var current = _v0.a;
				return _Utils_eq(current, number) ? $author$project$Tape$Card$Step$resync(
					A2(
						$author$project$Tape$Card$Step$withCard,
						$author$project$Tape$Card$ReadFailed($author$project$Tape$Card$ListNoAnswer),
						model)) : _Utils_Tuple2(model, _List_Nil);
			case 4:
				var current = _v0.a;
				var entry = _v0.b;
				return _Utils_eq(current, number) ? $author$project$Tape$Card$Step$resync(
					A2(
						$author$project$Tape$Card$Step$withCard,
						A2(
							$author$project$Tape$Card$Read,
							$author$project$Tape$Card$Step$shownOf(fields.fl),
							$author$project$Tape$Card$Unknown(entry.eV)),
						model)) : _Utils_Tuple2(model, _List_Nil);
			case 0:
				return _Utils_Tuple2(model, _List_Nil);
			case 1:
				return _Utils_Tuple2(model, _List_Nil);
			case 2:
				return _Utils_Tuple2(model, _List_Nil);
			default:
				return _Utils_Tuple2(model, _List_Nil);
		}
	});
var $author$project$Tape$Step$drainOver = F2(
	function (drain, model) {
		var fields = model;
		var _v0 = fields.fp;
		switch (_v0.$) {
			case 1:
				var current = _v0.a;
				return _Utils_eq(current, drain) ? _Utils_Tuple2(
					_Utils_update(
						fields,
						{fp: $author$project$Tape$Types$Idle}),
					_List_Nil) : _Utils_Tuple2(model, _List_Nil);
			case 2:
				var current = _v0.a;
				return _Utils_eq(current, drain) ? $author$project$Tape$Card$Step$list(
					_Utils_update(
						fields,
						{fp: $author$project$Tape$Types$Idle})) : _Utils_Tuple2(model, _List_Nil);
			case 0:
				return _Utils_Tuple2(model, _List_Nil);
			case 3:
				return A2($author$project$Tape$Card$Step$unanswered, drain, model);
			case 4:
				return A2($author$project$Tape$Card$Step$unanswered, drain, model);
			default:
				return _Utils_Tuple2(model, _List_Nil);
		}
	});
var $author$project$Tape$ended = function (event) {
	switch (event.$) {
		case 8:
			var link = event.a;
			return $elm$core$Maybe$Just(link);
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 2:
			return $elm$core$Maybe$Nothing;
		case 3:
			return $elm$core$Maybe$Nothing;
		case 4:
			return $elm$core$Maybe$Nothing;
		case 5:
			return $elm$core$Maybe$Nothing;
		case 6:
			return $elm$core$Maybe$Nothing;
		case 7:
			return $elm$core$Maybe$Nothing;
		case 9:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Tape$Types$Asking = {$: 0};
var $author$project$Tape$Types$Await = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Types$ChooseFile = {$: 1};
var $author$project$Tape$Types$Closing = {$: 4};
var $author$project$Tape$Types$End = {$: 9};
var $author$project$Tape$Types$Made = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Tape$Types$Playing = 1;
var $author$project$Tape$Types$Sending = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Tape$Types$Silent = 0;
var $author$project$Tape$Types$StartPlay = {$: 4};
var $author$project$Tape$Types$StopPlay = {$: 5};
var $author$project$Tape$Types$Unmade = {$: 0};
var $author$project$Tape$Card$Step$asking = function (_v0) {
	var fields = _v0;
	var _v1 = fields.fp;
	switch (_v1.$) {
		case 3:
			return true;
		case 4:
			return true;
		case 0:
			return false;
		case 1:
			return false;
		case 2:
			return false;
		default:
			return false;
	}
};
var $author$project$Tape$Card$Calm = {$: 0};
var $author$project$Tape$Card$Confirm = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Types$Removing = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Tape$Card$Step$find = function (stem) {
	return A2(
		$elm$core$Basics$composeR,
		$elm$core$List$filter(
			function (entry) {
				return _Utils_eq(entry.eV, stem);
			}),
		$elm$core$List$head);
};
var $author$project$Tape$Card$FactorySource = function (a) {
	return {$: 0, a: a};
};
var $author$project$Tape$Card$Imported = {$: 1};
var $author$project$Tape$Card$Unsure = {$: 2};
var $author$project$Tape$Card$kindOf = F2(
	function (factory, stem) {
		switch (factory.$) {
			case 1:
				var names = factory.a;
				var _v1 = A2(
					$elm$core$Dict$get,
					$author$project$Tape$Report$stemText(stem),
					names);
				if (!_v1.$) {
					var name = _v1.a;
					return $author$project$Tape$Card$FactorySource(name);
				} else {
					return $author$project$Tape$Card$Imported;
				}
			case 0:
				return $author$project$Tape$Card$Unsure;
			default:
				return $author$project$Tape$Card$Unsure;
		}
	});
var $author$project$Tape$Report$remotePath = function (_v0) {
	var stem = _v0;
	return '/CHIMERA/TAPES/' + (stem + '.SRC');
};
var $author$project$Tape$Card$rmPath = function (stem) {
	return 'rm ' + $author$project$Tape$Report$remotePath(stem);
};
var $author$project$Tape$Card$Step$hand = F2(
	function (cardHand, model) {
		var fields = model;
		var _v0 = _Utils_Tuple2(cardHand, fields.fl);
		_v0$3:
		while (true) {
			if (_v0.b.$ === 1) {
				switch (_v0.a.$) {
					case 0:
						var stem = _v0.a.a;
						var _v1 = _v0.b;
						var entries = _v1.a;
						var _v2 = _Utils_Tuple2(
							A2($author$project$Tape$Card$Step$find, stem, entries),
							A2($author$project$Tape$Card$kindOf, fields.fD, stem));
						if ((!_v2.a.$) && (_v2.b.$ === 1)) {
							var _v3 = _v2.b;
							return _Utils_Tuple2(
								A2(
									$author$project$Tape$Card$Step$withCard,
									A2(
										$author$project$Tape$Card$Read,
										entries,
										$author$project$Tape$Card$Confirm(stem)),
									model),
								_List_Nil);
						} else {
							return _Utils_Tuple2(model, _List_Nil);
						}
					case 2:
						if (_v0.b.b.$ === 1) {
							var _v4 = _v0.a;
							var _v5 = _v0.b;
							var entries = _v5.a;
							return _Utils_Tuple2(
								A2(
									$author$project$Tape$Card$Step$withCard,
									A2($author$project$Tape$Card$Read, entries, $author$project$Tape$Card$Calm),
									model),
								_List_Nil);
						} else {
							break _v0$3;
						}
					default:
						if (_v0.b.b.$ === 1) {
							var _v6 = _v0.a;
							var _v7 = _v0.b;
							var entries = _v7.a;
							var stem = _v7.b.a;
							var _v8 = _Utils_Tuple2(
								A2($author$project$Tape$Card$Step$find, stem, entries),
								$author$project$Tape$Card$Step$wire(model));
							if ((!_v8.a.$) && (!_v8.b)) {
								var entry = _v8.a.a;
								var _v9 = _v8.b;
								var _v10 = $author$project$Tape$Card$Step$waiting(
									A2(
										$author$project$Tape$Card$Step$withCard,
										A2($author$project$Tape$Card$Read, entries, $author$project$Tape$Card$Calm),
										model));
								var asked = _v10.a;
								var number = _v10.b;
								return _Utils_Tuple2(
									_Utils_update(
										asked,
										{
											fp: A2($author$project$Tape$Types$Removing, number, entry)
										}),
									_List_fromArray(
										[
											$author$project$Tape$Types$ToJs(
											$author$project$Tape$Types$SendLine(
												$author$project$Tape$Card$rmPath(stem))),
											$author$project$Tape$Types$AwaitCard(number)
										]));
							} else {
								return _Utils_Tuple2(model, _List_Nil);
							}
						} else {
							break _v0$3;
						}
				}
			} else {
				break _v0$3;
			}
		}
		return _Utils_Tuple2(model, _List_Nil);
	});
var $author$project$Tape$Types$Holding = function (a) {
	return {$: 3, a: a};
};
var $author$project$Tape$Step$with = F2(
	function (stage, _v0) {
		var fields = _v0;
		return _Utils_update(
			fields,
			{b: stage});
	});
var $author$project$Tape$Step$holding = function (held) {
	return $author$project$Tape$Step$with(
		$author$project$Tape$Types$Holding(held));
};
var $author$project$Tape$Step$madeOf = function (work) {
	switch (work.$) {
		case 2:
			var source = work.a;
			var playback = work.b;
			return $elm$core$Maybe$Just(
				_Utils_Tuple2(source, playback));
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 3:
			return $elm$core$Maybe$Nothing;
		case 4:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Tape$Types$Convert = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Tape$Types$Making = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Settings$Args = $elm$core$Basics$identity;
var $author$project$Tape$Settings$cycleOk = function (form) {
	if (!form.$) {
		return $elm$core$Result$Ok(0);
	} else {
		var table = form.a;
		var _v1 = $elm$core$String$toInt(
			$elm$core$String$trim(table.dZ));
		if (!_v1.$) {
			var samples = _v1.a;
			return ((samples >= 2) && (samples <= 65536)) ? $elm$core$Result$Ok(0) : $elm$core$Result$Err('CYCLE: 2 to 65536 samples');
		} else {
			return $elm$core$Result$Err('CYCLE: a whole number of samples');
		}
	}
};
var $author$project$Tape$Settings$rateHz = function (rate) {
	switch (rate) {
		case 0:
			return 48000;
		case 1:
			return 32000;
		case 2:
			return 24000;
		case 3:
			return 16000;
		case 4:
			return 12000;
		default:
			return 8000;
	}
};
var $author$project$Tape$Settings$formLines = function (settings) {
	var _v0 = settings.fK;
	if (!_v0.$) {
		return _List_fromArray(
			[
				'--rate',
				$elm$core$String$fromInt(
				($author$project$Tape$Settings$rateHz(settings.eK) / 1000) | 0) + 'k'
			]);
	} else {
		var table = _v0.a;
		return _Utils_ap(
			_List_fromArray(
				[
					'--transwave',
					$elm$core$String$trim(table.dZ),
					'--frames',
					$elm$core$String$fromInt(table.d7)
				]),
			function () {
				var _v1 = table.gA;
				if (!_v1) {
					return _List_Nil;
				} else {
					return _List_fromArray(
						['--top', '1024']);
				}
			}());
	}
};
var $elm$core$Basics$round = _Basics_round;
var $author$project$Tape$Settings$frameAt = F2(
	function (take, typed) {
		var _v0 = $elm$core$String$toFloat(
			$elm$core$String$trim(typed));
		if (!_v0.$) {
			var secs = _v0.a;
			return ($elm$core$Basics$isNaN(secs) || (secs < 0)) ? $elm$core$Result$Err('a time from 0') : $elm$core$Result$Ok(
				A2(
					$elm$core$Basics$min,
					take.d7,
					$elm$core$Basics$round(secs * take.eK)));
		} else {
			return $elm$core$Result$Err('a time in seconds');
		}
	});
var $author$project$Tape$Name$BadCharacter = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Name$EdgeSpace = {$: 3};
var $author$project$Tape$Name$Name = $elm$core$Basics$identity;
var $author$project$Tape$Name$NoName = {$: 0};
var $author$project$Tape$Name$TooLong = {$: 1};
var $author$project$Tape$Name$allowed = function (_char) {
	return $elm$core$Char$isUpper(_char) || ($elm$core$Char$isDigit(_char) || ((_char === ' ') || (_char === '-')));
};
var $author$project$Tape$Name$fromString = function (typed) {
	var raised = $elm$core$String$toUpper(typed);
	if ($elm$core$String$trim(raised) === '') {
		return $elm$core$Result$Err($author$project$Tape$Name$NoName);
	} else {
		if ($elm$core$String$length(raised) > 16) {
			return $elm$core$Result$Err($author$project$Tape$Name$TooLong);
		} else {
			var _v0 = A2(
				$elm$core$List$filter,
				A2($elm$core$Basics$composeR, $author$project$Tape$Name$allowed, $elm$core$Basics$not),
				$elm$core$String$toList(raised));
			if (_v0.b) {
				var bad = _v0.a;
				return $elm$core$Result$Err(
					$author$project$Tape$Name$BadCharacter(bad));
			} else {
				return (!_Utils_eq(
					$elm$core$String$trim(raised),
					raised)) ? $elm$core$Result$Err($author$project$Tape$Name$EdgeSpace) : $elm$core$Result$Ok(raised);
			}
		}
	}
};
var $elm$core$String$cons = _String_cons;
var $elm$core$String$fromChar = function (_char) {
	return A2($elm$core$String$cons, _char, '');
};
var $author$project$Tape$Settings$nameIssue = function (problem) {
	switch (problem.$) {
		case 0:
			return 'NAME: give it one';
		case 1:
			return 'NAME: 16 characters at most';
		case 2:
			var _char = problem.a;
			return 'NAME: A-Z, 0-9, space and - only, not ' + $elm$core$String$fromChar(_char);
		default:
			return 'NAME: no space at either end';
	}
};
var $author$project$Tape$Name$toString = function (_v0) {
	var name = _v0;
	return name;
};
var $author$project$Tape$Settings$args = F2(
	function (take, settings) {
		return A2(
			$elm$core$Result$andThen,
			function (_v0) {
				var made = _v0;
				return (_Utils_cmp(made.dK, made.c3) > 0) ? A2(
					$elm$core$Result$map,
					function (_v1) {
						return made;
					},
					$author$project$Tape$Settings$cycleOk(settings.fK)) : $elm$core$Result$Err('END must come after START');
			},
			A4(
				$elm$core$Result$map3,
				F3(
					function (from, to, nameLines) {
						return {
							c3: from,
							eo: _Utils_ap(
								$author$project$Tape$Settings$formLines(settings),
								nameLines),
							dK: to
						};
					}),
				A2(
					$elm$core$Result$mapError,
					$elm$core$Basics$append('START: '),
					A2($author$project$Tape$Settings$frameAt, take, settings.dE)),
				A2(
					$elm$core$Result$mapError,
					$elm$core$Basics$append('END: '),
					A2($author$project$Tape$Settings$frameAt, take, settings.c2)),
				A2(
					$elm$core$Result$mapError,
					$author$project$Tape$Settings$nameIssue,
					A2(
						$elm$core$Result$map,
						function (named) {
							return _List_fromArray(
								[
									'--name',
									$author$project$Tape$Name$toString(named)
								]);
						},
						$author$project$Tape$Name$fromString(settings.a6)))));
	});
var $author$project$Tape$Step$ticked = function (_v0) {
	var fields = _v0;
	return _Utils_Tuple2(
		_Utils_update(
			fields,
			{gy: fields.gy + 1}),
		fields.gy + 1);
};
var $author$project$Tape$Step$make = F2(
	function (held, model) {
		var _v0 = A2($author$project$Tape$Settings$args, held.e$, held.bU);
		if (!_v0.$) {
			var made = _v0.a;
			var _v1 = $author$project$Tape$Step$ticked(model);
			var fields = _v1.a;
			var number = _v1.b;
			return _Utils_Tuple2(
				_Utils_update(
					fields,
					{
						b: $author$project$Tape$Types$Holding(
							_Utils_update(
								held,
								{
									gF: $author$project$Tape$Types$Making(number)
								}))
					}),
				_List_fromArray(
					[
						$author$project$Tape$Types$ToJs(
						A2($author$project$Tape$Types$Convert, number, made))
					]));
		} else {
			return _Utils_Tuple2(
				A2(
					$author$project$Tape$Step$holding,
					_Utils_update(
						held,
						{gF: $author$project$Tape$Types$Unmade}),
					model),
				_List_Nil);
		}
	});
var $author$project$Tape$Step$putLine = function (source) {
	return A2(
		$elm$core$String$join,
		' ',
		_List_fromArray(
			[
				'put',
				$author$project$Tape$Report$remotePath(source.eV),
				$elm$core$String$fromInt(source.dU),
				source.fr
			]));
};
var $author$project$Tape$Step$sendable = function (work) {
	switch (work.$) {
		case 2:
			var source = work.a;
			var playback = work.b;
			return $elm$core$Maybe$Just(
				_Utils_Tuple2(source, playback));
		case 5:
			var source = work.a;
			return $elm$core$Maybe$Just(
				_Utils_Tuple2(source, 0));
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 3:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Tape$Step$sendingOf = function (work) {
	switch (work.$) {
		case 4:
			var source = work.a;
			var send = work.b;
			return $elm$core$Maybe$Just(
				_Utils_Tuple2(source, send));
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 2:
			return $elm$core$Maybe$Nothing;
		case 3:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Tape$Settings$Sample = {$: 0};
var $author$project$Tape$Settings$Top512 = 0;
var $author$project$Tape$Settings$Wavetable = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Settings$cycleDefault = '2048';
var $author$project$Tape$Step$wavetable = F2(
	function (settings, change) {
		var _v0 = settings.fK;
		if (_v0.$ === 1) {
			var table = _v0.a;
			return $elm$core$Maybe$Just(
				_Utils_update(
					settings,
					{
						fK: $author$project$Tape$Settings$Wavetable(
							change(table))
					}));
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Tape$Step$setting = F2(
	function (msg, settings) {
		switch (msg.$) {
			case 1:
				var rate = msg.a;
				return $elm$core$Maybe$Just(
					_Utils_update(
						settings,
						{eK: rate}));
			case 2:
				var typed = msg.a;
				return $elm$core$Maybe$Just(
					_Utils_update(
						settings,
						{dE: typed}));
			case 3:
				var typed = msg.a;
				return $elm$core$Maybe$Just(
					_Utils_update(
						settings,
						{c2: typed}));
			case 4:
				var typed = msg.a;
				return $elm$core$Maybe$Just(
					_Utils_update(
						settings,
						{
							a6: $elm$core$String$toUpper(typed)
						}));
			case 5:
				if (!msg.a) {
					var _v1 = msg.a;
					return $elm$core$Maybe$Just(
						_Utils_update(
							settings,
							{fK: $author$project$Tape$Settings$Sample}));
				} else {
					var _v2 = msg.a;
					var _v3 = settings.fK;
					if (!_v3.$) {
						return $elm$core$Maybe$Just(
							_Utils_update(
								settings,
								{
									fK: $author$project$Tape$Settings$Wavetable(
										{dZ: $author$project$Tape$Settings$cycleDefault, d7: 32, gA: 0})
								}));
					} else {
						return $elm$core$Maybe$Nothing;
					}
				}
			case 6:
				var typed = msg.a;
				return A2(
					$author$project$Tape$Step$wavetable,
					settings,
					function (table) {
						return _Utils_update(
							table,
							{dZ: typed});
					});
			case 7:
				var typed = msg.a;
				return A2(
					$elm$core$Maybe$andThen,
					function (frames) {
						return ((frames >= 1) && (frames <= 32)) ? A2(
							$author$project$Tape$Step$wavetable,
							settings,
							function (table) {
								return _Utils_update(
									table,
									{d7: frames});
							}) : $elm$core$Maybe$Nothing;
					},
					$elm$core$String$toInt(typed));
			case 8:
				var top = msg.a;
				return A2(
					$author$project$Tape$Step$wavetable,
					settings,
					function (table) {
						return _Utils_update(
							table,
							{gA: top});
					});
			case 0:
				return $elm$core$Maybe$Nothing;
			case 9:
				return $elm$core$Maybe$Nothing;
			case 10:
				return $elm$core$Maybe$Nothing;
			case 11:
				return $elm$core$Maybe$Nothing;
			case 12:
				return $elm$core$Maybe$Nothing;
			case 13:
				return $elm$core$Maybe$Nothing;
			default:
				return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Tape$Step$stopFirst = F2(
	function (held, _v0) {
		var model = _v0.a;
		var reqs = _v0.b;
		var _v1 = $author$project$Tape$Step$madeOf(held.gF);
		if (!_v1.$) {
			if (_v1.a.b === 1) {
				var _v2 = _v1.a;
				var _v3 = _v2.b;
				return _Utils_Tuple2(
					model,
					A2(
						$elm$core$List$cons,
						$author$project$Tape$Types$ToJs($author$project$Tape$Types$StopPlay),
						reqs));
			} else {
				var _v4 = _v1.a;
				var _v5 = _v4.b;
				return _Utils_Tuple2(model, reqs);
			}
		} else {
			return _Utils_Tuple2(model, reqs);
		}
	});
var $author$project$Tape$Step$stopping = function (playback) {
	if (playback === 1) {
		return _List_fromArray(
			[
				$author$project$Tape$Types$ToJs($author$project$Tape$Types$StopPlay)
			]);
	} else {
		return _List_Nil;
	}
};
var $author$project$Tape$Step$hand = F2(
	function (msg, model) {
		var fields = model;
		var _v0 = _Utils_Tuple2(msg, fields.b);
		_v0$8:
		while (true) {
			switch (_v0.a.$) {
				case 0:
					var _v1 = _v0.a;
					var stage = _v0.b;
					return $author$project$Tape$Card$Step$putOut(stage) ? _Utils_Tuple2(model, _List_Nil) : _Utils_Tuple2(
						model,
						_List_fromArray(
							[
								$author$project$Tape$Types$ToJs($author$project$Tape$Types$ChooseFile)
							]));
				case 14:
					var cardHand = _v0.a.a;
					return A2($author$project$Tape$Card$Step$hand, cardHand, model);
				case 13:
					var _v2 = _v0.a;
					var stage = _v0.b;
					return ($author$project$Tape$Card$Step$putOut(stage) || $author$project$Tape$Card$Step$asking(model)) ? _Utils_Tuple2(model, _List_Nil) : _Utils_Tuple2(
						A2($author$project$Tape$Step$with, $author$project$Tape$Types$Closing, model),
						_List_fromArray(
							[
								$author$project$Tape$Types$ToJs($author$project$Tape$Types$StopPlay),
								$author$project$Tape$Types$ToJs($author$project$Tape$Types$End)
							]));
				case 9:
					if (_v0.b.$ === 3) {
						var _v3 = _v0.a;
						var held = _v0.b.a;
						return $author$project$Tape$Card$Step$putOut(fields.b) ? _Utils_Tuple2(model, _List_Nil) : A2(
							$author$project$Tape$Step$stopFirst,
							held,
							A2($author$project$Tape$Step$make, held, model));
					} else {
						break _v0$8;
					}
				case 10:
					if (_v0.b.$ === 3) {
						var _v4 = _v0.a;
						var held = _v0.b.a;
						var _v5 = $author$project$Tape$Step$madeOf(held.gF);
						if (!_v5.$) {
							if (!_v5.a.b) {
								var _v6 = _v5.a;
								var source = _v6.a;
								var _v7 = _v6.b;
								return _Utils_Tuple2(
									A2(
										$author$project$Tape$Step$holding,
										_Utils_update(
											held,
											{
												gF: A2($author$project$Tape$Types$Made, source, 1)
											}),
										model),
									_List_fromArray(
										[
											$author$project$Tape$Types$ToJs($author$project$Tape$Types$StartPlay)
										]));
							} else {
								var _v8 = _v5.a;
								var _v9 = _v8.b;
								return _Utils_Tuple2(model, _List_Nil);
							}
						} else {
							return _Utils_Tuple2(model, _List_Nil);
						}
					} else {
						break _v0$8;
					}
				case 11:
					if (_v0.b.$ === 3) {
						var _v10 = _v0.a;
						var held = _v0.b.a;
						var _v11 = $author$project$Tape$Step$madeOf(held.gF);
						if (!_v11.$) {
							if (_v11.a.b === 1) {
								var _v12 = _v11.a;
								var source = _v12.a;
								var _v13 = _v12.b;
								return _Utils_Tuple2(
									A2(
										$author$project$Tape$Step$holding,
										_Utils_update(
											held,
											{
												gF: A2($author$project$Tape$Types$Made, source, 0)
											}),
										model),
									_List_fromArray(
										[
											$author$project$Tape$Types$ToJs($author$project$Tape$Types$StopPlay)
										]));
							} else {
								var _v14 = _v11.a;
								var _v15 = _v14.b;
								return _Utils_Tuple2(model, _List_Nil);
							}
						} else {
							return _Utils_Tuple2(model, _List_Nil);
						}
					} else {
						break _v0$8;
					}
				case 12:
					if (_v0.b.$ === 3) {
						var _v16 = _v0.a;
						var held = _v0.b.a;
						var _v17 = _Utils_Tuple3(
							$author$project$Tape$Step$sendable(held.gF),
							fields.f_,
							fields.fp);
						if (((!_v17.a.$) && (!_v17.b)) && (!_v17.c.$)) {
							var _v18 = _v17.a.a;
							var source = _v18.a;
							var playback = _v18.b;
							var _v19 = _v17.b;
							var _v20 = _v17.c;
							var _v21 = $author$project$Tape$Step$ticked(
								A2(
									$author$project$Tape$Step$holding,
									_Utils_update(
										held,
										{
											gF: A2($author$project$Tape$Types$Sending, source, $author$project$Tape$Types$Asking)
										}),
									model));
							var waited = _v21.a;
							var tick = _v21.b;
							return _Utils_Tuple2(
								waited,
								_Utils_ap(
									$author$project$Tape$Step$stopping(playback),
									_List_fromArray(
										[
											$author$project$Tape$Types$ToJs(
											$author$project$Tape$Types$SendLine(
												$author$project$Tape$Step$putLine(source))),
											$author$project$Tape$Types$Await(tick)
										])));
						} else {
							return _Utils_Tuple2(model, _List_Nil);
						}
					} else {
						break _v0$8;
					}
				default:
					if (_v0.b.$ === 3) {
						var held = _v0.b.a;
						var _v22 = _Utils_Tuple2(
							$author$project$Tape$Step$sendingOf(held.gF),
							A2($author$project$Tape$Step$setting, msg, held.bU));
						if ((_v22.a.$ === 1) && (!_v22.b.$)) {
							var _v23 = _v22.a;
							var settings = _v22.b.a;
							return A2(
								$author$project$Tape$Step$stopFirst,
								held,
								_Utils_Tuple2(
									A2(
										$author$project$Tape$Step$holding,
										_Utils_update(
											held,
											{bU: settings, gF: $author$project$Tape$Types$Unmade}),
										model),
									_List_Nil));
						} else {
							return _Utils_Tuple2(model, _List_Nil);
						}
					} else {
						break _v0$8;
					}
			}
		}
		return _Utils_Tuple2(model, _List_Nil);
	});
var $author$project$Tape$Card$ListBusy = {$: 0};
var $author$project$Tape$Card$ListOutOfTurn = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Card$ListRefused = function (a) {
	return {$: 3, a: a};
};
var $author$project$Tape$Card$Step$idle = function (_v0) {
	var fields = _v0;
	return _Utils_update(
		fields,
		{fp: $author$project$Tape$Types$Idle});
};
var $author$project$Tape$Card$Deleted = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Card$Kept = F2(
	function (a, b) {
		return {$: 5, a: a, b: b};
	});
var $author$project$Tape$Card$RmNoAnswer = {$: 1};
var $author$project$Tape$Card$Step$settled = F2(
	function (entries, card) {
		switch (card.$) {
			case 1:
				switch (card.b.$) {
					case 4:
						var stem = card.b.a;
						var _v1 = A2($author$project$Tape$Card$Step$find, stem, entries);
						if (!_v1.$) {
							return A2($author$project$Tape$Card$Kept, stem, $author$project$Tape$Card$RmNoAnswer);
						} else {
							return $author$project$Tape$Card$Deleted(stem);
						}
					case 1:
						return $author$project$Tape$Card$Calm;
					case 2:
						var note = card.b;
						return note;
					case 3:
						var note = card.b;
						return note;
					case 5:
						var note = card.b;
						return note;
					default:
						var _v2 = card.b;
						return $author$project$Tape$Card$Calm;
				}
			case 0:
				return $author$project$Tape$Card$Calm;
			default:
				return $author$project$Tape$Card$Calm;
		}
	});
var $author$project$Tape$Reply$word = function (reply) {
	switch (reply.$) {
		case 0:
			return 'READY';
		case 1:
			return 'OK PRESENT';
		case 2:
			var bytes = reply.a;
			return 'ACK ' + $elm$core$String$fromInt(bytes);
		case 3:
			return 'OK';
		case 4:
			return 'ERR busy';
		case 5:
			return 'ERR put';
		case 6:
			if (!reply.a.$) {
				var entry = reply.a.a;
				return $author$project$Tape$Report$stemText(entry.eV) + ('.SRC ' + $elm$core$String$fromInt(entry.dU));
			} else {
				var _v1 = reply.a;
				return 'another file';
			}
		case 7:
			if (!reply.a.$) {
				var _v2 = reply.a;
				return 'ERR ls: FILE NOT FOUND';
			} else {
				var why = reply.a.a;
				return 'ERR ls: ' + why;
			}
		case 8:
			return 'ERR rm';
		default:
			var line = reply.a;
			return line;
	}
};
var $author$project$Tape$Card$Step$listed = F4(
	function (line, number, sofar, model) {
		var fields = model;
		var read = function (entries) {
			return _Utils_Tuple2(
				$author$project$Tape$Card$Step$idle(
					A2(
						$author$project$Tape$Card$Step$withCard,
						A2(
							$author$project$Tape$Card$Read,
							entries,
							A2($author$project$Tape$Card$Step$settled, entries, fields.fl)),
						model)),
				_List_Nil);
		};
		var outOfTurn = $author$project$Tape$Card$Step$resync(
			A2(
				$author$project$Tape$Card$Step$withCard,
				$author$project$Tape$Card$ReadFailed(
					$author$project$Tape$Card$ListOutOfTurn(
						$author$project$Tape$Reply$word(line))),
				model));
		var gathering = function (entries) {
			return _Utils_Tuple2(
				_Utils_update(
					fields,
					{
						fp: A2($author$project$Tape$Types$Listing, number, entries)
					}),
				_List_Nil);
		};
		var failed = function (failure) {
			return _Utils_Tuple2(
				$author$project$Tape$Card$Step$idle(
					A2(
						$author$project$Tape$Card$Step$withCard,
						$author$project$Tape$Card$ReadFailed(failure),
						model)),
				_List_Nil);
		};
		switch (line.$) {
			case 6:
				if (!line.a.$) {
					var entry = line.a.a;
					return gathering(
						A2($elm$core$List$cons, entry, sofar));
				} else {
					var _v1 = line.a;
					return gathering(sofar);
				}
			case 3:
				return read(
					$elm$core$List$reverse(sofar));
			case 7:
				if (!line.a.$) {
					var _v2 = line.a;
					return read(_List_Nil);
				} else {
					var why = line.a.a;
					return failed(
						$author$project$Tape$Card$ListRefused(why));
				}
			case 4:
				return failed($author$project$Tape$Card$ListBusy);
			case 0:
				return outOfTurn;
			case 1:
				return outOfTurn;
			case 2:
				return outOfTurn;
			case 5:
				return outOfTurn;
			case 8:
				return outOfTurn;
			default:
				return outOfTurn;
		}
	});
var $author$project$Tape$Card$AlreadyGone = function (a) {
	return {$: 3, a: a};
};
var $author$project$Tape$Card$RmBusy = {$: 0};
var $author$project$Tape$Card$Step$removed = F3(
	function (line, entry, model) {
		var fields = model;
		var entries = $author$project$Tape$Card$Step$shownOf(fields.fl);
		var kept = function (reason) {
			return _Utils_Tuple2(
				$author$project$Tape$Card$Step$idle(
					A2(
						$author$project$Tape$Card$Step$withCard,
						A2(
							$author$project$Tape$Card$Read,
							entries,
							A2($author$project$Tape$Card$Kept, entry.eV, reason)),
						model)),
				_List_Nil);
		};
		var outOfTurn = $author$project$Tape$Card$Step$resync(
			A2(
				$author$project$Tape$Card$Step$withCard,
				A2(
					$author$project$Tape$Card$Read,
					entries,
					$author$project$Tape$Card$Unknown(entry.eV)),
				model));
		var relist = function (note) {
			return $author$project$Tape$Card$Step$list(
				$author$project$Tape$Card$Step$idle(
					A2(
						$author$project$Tape$Card$Step$withCard,
						A2($author$project$Tape$Card$Read, entries, note),
						model)));
		};
		switch (line.$) {
			case 3:
				return relist(
					$author$project$Tape$Card$Deleted(entry.eV));
			case 8:
				if (!line.a.$) {
					var _v1 = line.a;
					return relist(
						$author$project$Tape$Card$AlreadyGone(entry.eV));
				} else {
					var reason = line.a.a;
					return kept(reason);
				}
			case 4:
				return kept($author$project$Tape$Card$RmBusy);
			case 0:
				return outOfTurn;
			case 1:
				return outOfTurn;
			case 2:
				return outOfTurn;
			case 5:
				return outOfTurn;
			case 6:
				return outOfTurn;
			case 7:
				return outOfTurn;
			default:
				return outOfTurn;
		}
	});
var $author$project$Tape$Card$Step$reply = F2(
	function (line, model) {
		var fields = model;
		var _v0 = fields.fp;
		switch (_v0.$) {
			case 3:
				var number = _v0.a;
				var sofar = _v0.b;
				return $elm$core$Maybe$Just(
					A4($author$project$Tape$Card$Step$listed, line, number, sofar, model));
			case 4:
				var entry = _v0.b;
				return $elm$core$Maybe$Just(
					A3($author$project$Tape$Card$Step$removed, line, entry, model));
			case 0:
				return $elm$core$Maybe$Nothing;
			case 1:
				return $elm$core$Maybe$Nothing;
			case 2:
				return $elm$core$Maybe$Nothing;
			default:
				return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Tape$Card$Step$garbled = F2(
	function (what, model) {
		return A2(
			$author$project$Tape$Card$Step$reply,
			$author$project$Tape$Reply$Unexpected(what),
			model);
	});
var $author$project$Tape$Types$Empty = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Card$FactoryKnown = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Card$FactoryMissing = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Types$Failed = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Types$Fresh = {$: 0};
var $author$project$Tape$Types$LinkGone = {$: 3};
var $author$project$Tape$Types$Linked = 0;
var $author$project$Tape$Types$OutOfTurn = function (a) {
	return {$: 4, a: a};
};
var $author$project$Tape$Types$ReadFile = {$: 2};
var $author$project$Tape$Types$Reading = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Types$Sent = F2(
	function (a, b) {
		return {$: 5, a: a, b: b};
	});
var $author$project$Tape$Types$Unmakeable = function (a) {
	return {$: 3, a: a};
};
var $author$project$Tape$Types$Unread = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Tape$Types$Abort = {$: 8};
var $author$project$Tape$Types$AwaitQuiet = function (a) {
	return {$: 3, a: a};
};
var $author$project$Tape$Types$Draining = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Step$abort = F4(
	function (failure, source, held, model) {
		var _v0 = A2(
			$author$project$Tape$Step$holding,
			_Utils_update(
				held,
				{
					gF: A2(
						$author$project$Tape$Types$Sent,
						source,
						$author$project$Tape$Types$Failed(failure))
				}),
			model);
		var fields = _v0;
		var drain = fields.fx + 1;
		return _Utils_Tuple2(
			_Utils_update(
				fields,
				{
					fp: $author$project$Tape$Types$Draining(drain),
					fx: drain
				}),
			_List_fromArray(
				[
					$author$project$Tape$Types$ToJs($author$project$Tape$Types$Abort),
					$author$project$Tape$Types$AwaitQuiet(drain)
				]));
	});
var $author$project$Tape$Settings$K24 = 2;
var $author$project$Tape$Settings$maxSeconds = F2(
	function (limit, rate) {
		return ((((limit - 1024) * (504 / 508)) * 2) / 3) / $author$project$Tape$Settings$rateHz(rate);
	});
var $elm$core$Bitwise$shiftRightBy = _Bitwise_shiftRightBy;
var $elm$core$String$repeatHelp = F3(
	function (n, chunk, result) {
		return (n <= 0) ? result : A3(
			$elm$core$String$repeatHelp,
			n >> 1,
			_Utils_ap(chunk, chunk),
			(!(n & 1)) ? result : _Utils_ap(result, chunk));
	});
var $elm$core$String$repeat = F2(
	function (n, chunk) {
		return A3($elm$core$String$repeatHelp, n, chunk, '');
	});
var $elm$core$String$padLeft = F3(
	function (n, _char, string) {
		return _Utils_ap(
			A2(
				$elm$core$String$repeat,
				n - $elm$core$String$length(string),
				$elm$core$String$fromChar(_char)),
			string);
	});
var $author$project$Tape$Settings$seconds = F2(
	function (frames, rate) {
		var millis = $elm$core$Basics$round((frames * 1000) / rate);
		return $elm$core$String$fromInt((millis / 1000) | 0) + ('.' + A3(
			$elm$core$String$padLeft,
			3,
			'0',
			$elm$core$String$fromInt(
				A2($elm$core$Basics$modBy, 1000, millis))));
	});
var $author$project$Tape$Settings$defaults = function (take) {
	var most = $elm$core$Basics$floor(
		A2($author$project$Tape$Settings$maxSeconds, 1048576, 2) * take.eK);
	return {
		c2: A2(
			$author$project$Tape$Settings$seconds,
			A2($elm$core$Basics$min, take.d7, most),
			take.eK),
		fK: $author$project$Tape$Settings$Sample,
		a6: take.a6,
		eK: 2,
		dE: '0'
	};
};
var $author$project$Tape$Step$abortRefused = function (reply) {
	switch (reply.$) {
		case 9:
			var line = reply.a;
			return A2($elm$core$String$startsWith, 'ERR unknown command abort', line);
		case 0:
			return false;
		case 1:
			return false;
		case 2:
			return false;
		case 3:
			return false;
		case 4:
			return false;
		case 5:
			return false;
		case 6:
			return false;
		case 7:
			return false;
		default:
			return false;
	}
};
var $author$project$Tape$Card$Step$resynced = function (model) {
	var fields = model;
	var _v0 = fields.fl;
	switch (_v0.$) {
		case 1:
			return $author$project$Tape$Card$Step$list(
				$author$project$Tape$Card$Step$idle(model));
		case 0:
			return _Utils_Tuple2(
				$author$project$Tape$Card$Step$idle(model),
				_List_Nil);
		default:
			return _Utils_Tuple2(
				$author$project$Tape$Card$Step$idle(model),
				_List_Nil);
	}
};
var $author$project$Tape$Types$AwaitSettle = function (a) {
	return {$: 4, a: a};
};
var $author$project$Tape$Types$Settling = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Step$settle = function (_v0) {
	var fields = _v0;
	var drain = fields.fx + 1;
	return _Utils_Tuple2(
		_Utils_update(
			fields,
			{
				fp: $author$project$Tape$Types$Settling(drain),
				fx: drain
			}),
		_List_fromArray(
			[
				$author$project$Tape$Types$AwaitSettle(drain)
			]));
};
var $author$project$Tape$Step$quieted = F2(
	function (reply, model) {
		var fields = model;
		var ends = function () {
			switch (reply.$) {
				case 5:
					return true;
				case 3:
					return true;
				case 1:
					return true;
				case 4:
					return true;
				case 0:
					return false;
				case 2:
					return false;
				case 6:
					return false;
				case 7:
					return false;
				case 8:
					return false;
				default:
					return $author$project$Tape$Step$abortRefused(reply);
			}
		}();
		var _v0 = _Utils_Tuple2(fields.fp, ends);
		switch (_v0.a.$) {
			case 5:
				var _v1 = _v0.a;
				return $author$project$Tape$Step$abortRefused(reply) ? $author$project$Tape$Card$Step$resynced(model) : _Utils_Tuple2(model, _List_Nil);
			case 1:
				if (_v0.b) {
					return _Utils_Tuple2(
						_Utils_update(
							fields,
							{fp: $author$project$Tape$Types$Idle}),
						_List_Nil);
				} else {
					return _Utils_Tuple2(model, _List_Nil);
				}
			case 2:
				return $author$project$Tape$Step$settle(model);
			case 0:
				var _v2 = _v0.a;
				return _Utils_Tuple2(model, _List_Nil);
			case 3:
				var _v3 = _v0.a;
				return _Utils_Tuple2(model, _List_Nil);
			default:
				var _v4 = _v0.a;
				return _Utils_Tuple2(model, _List_Nil);
		}
	});
var $author$project$Tape$Types$AlreadyThere = {$: 1};
var $author$project$Tape$Types$Chunk = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Types$Landed = {$: 0};
var $author$project$Tape$Types$Sealing = {$: 2};
var $author$project$Tape$Types$SendChunk = function (a) {
	return {$: 7, a: a};
};
var $author$project$Tape$Types$UnitBusy = {$: 1};
var $author$project$Tape$Types$UnitRefused = function (a) {
	return {$: 0, a: a};
};
var $author$project$Tape$Step$chunkBytes = 256 * 1024;
var $author$project$Tape$Step$sendStep = F5(
	function (reply, source, send, held, model) {
		var stop = function (outcome) {
			return _Utils_Tuple2(
				A2(
					$author$project$Tape$Step$holding,
					_Utils_update(
						held,
						{
							gF: A2($author$project$Tape$Types$Sent, source, outcome)
						}),
					model),
				_List_Nil);
		};
		var outOfTurn = A4(
			$author$project$Tape$Step$abort,
			$author$project$Tape$Types$OutOfTurn(
				$author$project$Tape$Reply$word(reply)),
			source,
			held,
			model);
		var onCard = function (outcome) {
			var _v5 = A2(
				$author$project$Tape$Step$holding,
				_Utils_update(
					held,
					{
						gF: A2($author$project$Tape$Types$Sent, source, outcome)
					}),
				model);
			var fields = _v5;
			return $author$project$Tape$Card$Step$list(
				_Utils_update(
					fields,
					{
						bg: A3(
							$elm$core$Dict$insert,
							$author$project$Tape$Report$stemText(source.eV),
							source.a6,
							fields.bg)
					}));
		};
		var next = F2(
			function (to, reqs) {
				var _v4 = $author$project$Tape$Step$ticked(
					A2(
						$author$project$Tape$Step$holding,
						_Utils_update(
							held,
							{
								gF: A2($author$project$Tape$Types$Sending, source, to)
							}),
						model));
				var waited = _v4.a;
				var tick = _v4.b;
				return _Utils_Tuple2(
					waited,
					_Utils_ap(
						reqs,
						_List_fromArray(
							[
								$author$project$Tape$Types$Await(tick)
							])));
			});
		switch (send.$) {
			case 0:
				switch (reply.$) {
					case 0:
						return A2(
							next,
							$author$project$Tape$Types$Chunk(0),
							_List_fromArray(
								[
									$author$project$Tape$Types$ToJs(
									$author$project$Tape$Types$SendChunk(0))
								]));
					case 1:
						return onCard($author$project$Tape$Types$AlreadyThere);
					case 4:
						return stop(
							$author$project$Tape$Types$Failed($author$project$Tape$Types$UnitBusy));
					case 5:
						var error = reply.a;
						return stop(
							$author$project$Tape$Types$Failed(
								$author$project$Tape$Types$UnitRefused(error)));
					case 2:
						return outOfTurn;
					case 3:
						return outOfTurn;
					case 6:
						return outOfTurn;
					case 7:
						return outOfTurn;
					case 8:
						return outOfTurn;
					default:
						return outOfTurn;
				}
			case 1:
				var index = send.a;
				switch (reply.$) {
					case 2:
						var bytes = reply.a;
						var end = A2($elm$core$Basics$min, source.dU, (index + 1) * $author$project$Tape$Step$chunkBytes);
						return (!_Utils_eq(bytes, end)) ? outOfTurn : (_Utils_eq(end, source.dU) ? A2(next, $author$project$Tape$Types$Sealing, _List_Nil) : A2(
							next,
							$author$project$Tape$Types$Chunk(index + 1),
							_List_fromArray(
								[
									$author$project$Tape$Types$ToJs(
									$author$project$Tape$Types$SendChunk(index + 1))
								])));
					case 5:
						var error = reply.a;
						return stop(
							$author$project$Tape$Types$Failed(
								$author$project$Tape$Types$UnitRefused(error)));
					case 0:
						return outOfTurn;
					case 1:
						return outOfTurn;
					case 3:
						return outOfTurn;
					case 4:
						return outOfTurn;
					case 6:
						return outOfTurn;
					case 7:
						return outOfTurn;
					case 8:
						return outOfTurn;
					default:
						return outOfTurn;
				}
			default:
				switch (reply.$) {
					case 3:
						return onCard($author$project$Tape$Types$Landed);
					case 5:
						var error = reply.a;
						return stop(
							$author$project$Tape$Types$Failed(
								$author$project$Tape$Types$UnitRefused(error)));
					case 0:
						return outOfTurn;
					case 1:
						return outOfTurn;
					case 2:
						return outOfTurn;
					case 4:
						return outOfTurn;
					case 6:
						return outOfTurn;
					case 7:
						return outOfTurn;
					case 8:
						return outOfTurn;
					default:
						return outOfTurn;
				}
		}
	});
var $author$project$Tape$Step$stepImport = F2(
	function (event, model) {
		var fields = model;
		var _v0 = _Utils_Tuple2(event, fields.b);
		_v0$9:
		while (true) {
			switch (_v0.a.$) {
				case 0:
					var open = _v0.a.a;
					return open ? $author$project$Tape$Step$settle(
						_Utils_update(
							fields,
							{
								f_: 0,
								b: $author$project$Tape$Types$Empty($author$project$Tape$Types$Fresh)
							})) : _Utils_Tuple2(
						_Utils_update(
							fields,
							{
								f_: 1,
								b: $author$project$Tape$Types$Empty($author$project$Tape$Types$Fresh)
							}),
						_List_Nil);
				case 9:
					if (!_v0.a.a.$) {
						var names = _v0.a.a.a;
						return _Utils_Tuple2(
							_Utils_update(
								fields,
								{
									fD: $author$project$Tape$Card$FactoryKnown(names)
								}),
							_List_Nil);
					} else {
						var why = _v0.a.a.a;
						return _Utils_Tuple2(
							_Utils_update(
								fields,
								{
									fD: $author$project$Tape$Card$FactoryMissing(why)
								}),
							_List_Nil);
					}
				case 1:
					switch (_v0.b.$) {
						case 1:
							var file = _v0.a.a;
							return _Utils_Tuple2(
								A2(
									$author$project$Tape$Step$with,
									$author$project$Tape$Types$Reading(file),
									model),
								_List_fromArray(
									[
										$author$project$Tape$Types$ToJs($author$project$Tape$Types$ReadFile)
									]));
						case 3:
							var file = _v0.a.a;
							var held = _v0.b.a;
							return $author$project$Tape$Card$Step$putOut(fields.b) ? _Utils_Tuple2(model, _List_Nil) : A2(
								$author$project$Tape$Step$stopFirst,
								held,
								_Utils_Tuple2(
									A2(
										$author$project$Tape$Step$with,
										$author$project$Tape$Types$Reading(file),
										model),
									_List_fromArray(
										[
											$author$project$Tape$Types$ToJs($author$project$Tape$Types$ReadFile)
										])));
						default:
							return _Utils_Tuple2(model, _List_Nil);
					}
				case 2:
					var _v1 = _v0.a;
					return _Utils_Tuple2(model, _List_Nil);
				case 3:
					if (_v0.a.b.$ === 1) {
						if (_v0.b.$ === 2) {
							var _v2 = _v0.a;
							var file = _v2.a;
							var refusal = _v2.b.a;
							return _Utils_Tuple2(
								A2(
									$author$project$Tape$Step$with,
									$author$project$Tape$Types$Empty(
										A2($author$project$Tape$Types$Unread, file, refusal)),
									model),
								_List_Nil);
						} else {
							break _v0$9;
						}
					} else {
						if (_v0.b.$ === 2) {
							var _v3 = _v0.a;
							var take = _v3.b.a;
							return A2(
								$author$project$Tape$Step$make,
								{
									bU: $author$project$Tape$Settings$defaults(take),
									e$: take,
									gF: $author$project$Tape$Types$Unmade
								},
								model);
						} else {
							break _v0$9;
						}
					}
				case 4:
					if (_v0.b.$ === 3) {
						var _v5 = _v0.a;
						var number = _v5.a;
						var result = _v5.b;
						var held = _v0.b.a;
						var _v6 = held.gF;
						switch (_v6.$) {
							case 1:
								var asked = _v6.a;
								if (!_Utils_eq(asked, number)) {
									return _Utils_Tuple2(model, _List_Nil);
								} else {
									if (!result.$) {
										var source = result.a;
										return _Utils_Tuple2(
											A2(
												$author$project$Tape$Step$holding,
												_Utils_update(
													held,
													{
														gF: A2($author$project$Tape$Types$Made, source, 0)
													}),
												model),
											_List_Nil);
									} else {
										var refusal = result.a;
										return _Utils_Tuple2(
											A2(
												$author$project$Tape$Step$holding,
												_Utils_update(
													held,
													{
														gF: $author$project$Tape$Types$Unmakeable(refusal)
													}),
												model),
											_List_Nil);
									}
								}
							case 0:
								return _Utils_Tuple2(model, _List_Nil);
							case 2:
								return _Utils_Tuple2(model, _List_Nil);
							case 3:
								return _Utils_Tuple2(model, _List_Nil);
							case 4:
								return _Utils_Tuple2(model, _List_Nil);
							default:
								return _Utils_Tuple2(model, _List_Nil);
						}
					} else {
						var _v8 = _v0.a;
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 5:
					if (_v0.b.$ === 3) {
						var _v9 = _v0.a;
						var held = _v0.b.a;
						var _v10 = $author$project$Tape$Step$madeOf(held.gF);
						if (!_v10.$) {
							if (_v10.a.b === 1) {
								var _v11 = _v10.a;
								var source = _v11.a;
								var _v12 = _v11.b;
								return _Utils_Tuple2(
									A2(
										$author$project$Tape$Step$holding,
										_Utils_update(
											held,
											{
												gF: A2($author$project$Tape$Types$Made, source, 0)
											}),
										model),
									_List_Nil);
							} else {
								var _v13 = _v10.a;
								var _v14 = _v13.b;
								return _Utils_Tuple2(model, _List_Nil);
							}
						} else {
							return _Utils_Tuple2(model, _List_Nil);
						}
					} else {
						var _v15 = _v0.a;
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 6:
					if (_v0.b.$ === 3) {
						var reply = _v0.a.a;
						var held = _v0.b.a;
						var _v16 = $author$project$Tape$Step$sendingOf(held.gF);
						if (!_v16.$) {
							var _v17 = _v16.a;
							var source = _v17.a;
							var send = _v17.b;
							return A5($author$project$Tape$Step$sendStep, reply, source, send, held, model);
						} else {
							return A2($author$project$Tape$Step$quieted, reply, model);
						}
					} else {
						var reply = _v0.a.a;
						return A2($author$project$Tape$Step$quieted, reply, model);
					}
				case 7:
					if (_v0.b.$ === 3) {
						var _v18 = _v0.a;
						var held = _v0.b.a;
						var _v19 = $author$project$Tape$Step$sendingOf(held.gF);
						if (!_v19.$) {
							var _v20 = _v19.a;
							var source = _v20.a;
							return _Utils_Tuple2(
								_Utils_update(
									fields,
									{
										fl: $author$project$Tape$Card$NotRead,
										fp: $author$project$Tape$Types$Idle,
										f_: 1,
										b: $author$project$Tape$Types$Holding(
											_Utils_update(
												held,
												{
													gF: A2(
														$author$project$Tape$Types$Sent,
														source,
														$author$project$Tape$Types$Failed($author$project$Tape$Types$LinkGone))
												}))
									}),
								_List_Nil);
						} else {
							return _Utils_Tuple2(
								_Utils_update(
									fields,
									{fl: $author$project$Tape$Card$NotRead, fp: $author$project$Tape$Types$Idle, f_: 1}),
								_List_Nil);
						}
					} else {
						var _v21 = _v0.a;
						return _Utils_Tuple2(
							_Utils_update(
								fields,
								{fl: $author$project$Tape$Card$NotRead, fp: $author$project$Tape$Types$Idle, f_: 1}),
							_List_Nil);
					}
				case 10:
					if (_v0.b.$ === 3) {
						var what = _v0.a.a;
						var held = _v0.b.a;
						var _v22 = $author$project$Tape$Step$sendingOf(held.gF);
						if (!_v22.$) {
							var _v23 = _v22.a;
							var source = _v23.a;
							return A4(
								$author$project$Tape$Step$abort,
								$author$project$Tape$Types$OutOfTurn(what),
								source,
								held,
								model);
						} else {
							return _Utils_Tuple2(model, _List_Nil);
						}
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				default:
					return _Utils_Tuple2(model, _List_Nil);
			}
		}
		var _v4 = _v0.a;
		return _Utils_Tuple2(model, _List_Nil);
	});
var $author$project$Tape$Step$step = F2(
	function (event, model) {
		var card = function () {
			switch (event.$) {
				case 6:
					var reply = event.a;
					return A2($author$project$Tape$Card$Step$reply, reply, model);
				case 10:
					var what = event.a;
					return A2($author$project$Tape$Card$Step$garbled, what, model);
				case 0:
					return $elm$core$Maybe$Nothing;
				case 1:
					return $elm$core$Maybe$Nothing;
				case 2:
					return $elm$core$Maybe$Nothing;
				case 3:
					return $elm$core$Maybe$Nothing;
				case 4:
					return $elm$core$Maybe$Nothing;
				case 5:
					return $elm$core$Maybe$Nothing;
				case 7:
					return $elm$core$Maybe$Nothing;
				case 8:
					return $elm$core$Maybe$Nothing;
				default:
					return $elm$core$Maybe$Nothing;
			}
		}();
		if (!card.$) {
			var taken = card.a;
			return taken;
		} else {
			return A2($author$project$Tape$Step$stepImport, event, model);
		}
	});
var $author$project$Tape$Types$NoAnswer = {$: 2};
var $author$project$Tape$Step$timedOut = F2(
	function (tick, model) {
		var fields = model;
		var _v0 = _Utils_Tuple2(
			_Utils_eq(tick, fields.gy),
			fields.b);
		if (_v0.a && (_v0.b.$ === 3)) {
			var held = _v0.b.a;
			var _v1 = $author$project$Tape$Step$sendingOf(held.gF);
			if (!_v1.$) {
				var _v2 = _v1.a;
				var source = _v2.a;
				return A4($author$project$Tape$Step$abort, $author$project$Tape$Types$NoAnswer, source, held, model);
			} else {
				return _Utils_Tuple2(model, _List_Nil);
			}
		} else {
			return _Utils_Tuple2(model, _List_Nil);
		}
	});
var $author$project$Tape$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var value = msg.a;
				var event = $author$project$Tape$Wire$decode(value);
				var _v1 = A2($author$project$Tape$Step$step, event, model);
				var next = _v1.a;
				var reqs = _v1.b;
				return _Utils_Tuple3(
					next,
					$author$project$Tape$send(reqs),
					$author$project$Tape$ended(event));
			case 1:
				var pressed = msg.a;
				var _v2 = A2($author$project$Tape$Step$hand, pressed, model);
				var next = _v2.a;
				var reqs = _v2.b;
				return _Utils_Tuple3(
					next,
					$author$project$Tape$send(reqs),
					$elm$core$Maybe$Nothing);
			case 2:
				var tick = msg.a;
				var _v3 = A2($author$project$Tape$Step$timedOut, tick, model);
				var next = _v3.a;
				var reqs = _v3.b;
				return _Utils_Tuple3(
					next,
					$author$project$Tape$send(reqs),
					$elm$core$Maybe$Nothing);
			default:
				var drain = msg.a;
				var _v4 = A2($author$project$Tape$Step$drainOver, drain, model);
				var next = _v4.a;
				var reqs = _v4.b;
				return _Utils_Tuple3(
					next,
					$author$project$Tape$send(reqs),
					$elm$core$Maybe$Nothing);
		}
	});
var $author$project$Update$Types$Hold = function (a) {
	return {$: 12, a: a};
};
var $author$project$Update$Types$Garbled = function (a) {
	return {$: 11, a: a};
};
var $author$project$Update$Types$Answered = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Update$Types$BackDone = function (a) {
	return {$: 8, a: a};
};
var $author$project$Update$Types$Begun = function (a) {
	return {$: 0, a: a};
};
var $author$project$Update$Types$Cancelled = {$: 2};
var $author$project$Update$Types$Copied = function (a) {
	return {$: 4, a: a};
};
var $author$project$Update$Types$DeviceIs = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$Types$Ended = function (a) {
	return {$: 10, a: a};
};
var $author$project$Update$Types$Found = {$: 0};
var $author$project$Update$Types$Mismatch = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$Types$NoWebUsb = {$: 4};
var $author$project$Update$Types$NotFound = {$: 1};
var $author$project$Update$Types$OtherOnLink = function (a) {
	return {$: 14, a: a};
};
var $author$project$Update$Types$ReleaseCancelled = {$: 2};
var $author$project$Update$Types$ReleaseIs = function (a) {
	return {$: 1, a: a};
};
var $author$project$Update$Types$Unrelated = {$: 12};
var $author$project$Update$Types$Unsent = function (a) {
	return {$: 13, a: a};
};
var $author$project$Update$Types$WriteDone = function (a) {
	return {$: 7, a: a};
};
var $author$project$Update$Types$WriteOk = {$: 0};
var $author$project$Update$Types$Written = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$Types$Wrong = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$Types$Gone = {$: 2};
var $author$project$Update$Types$NoAnswer = {$: 1};
var $author$project$Update$Types$Said = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Update$Wire$exactly = function (want) {
	return A2(
		$elm$json$Json$Decode$andThen,
		function (got) {
			return _Utils_eq(got, want) ? $elm$json$Json$Decode$succeed(got) : $elm$json$Json$Decode$fail('not this one');
		},
		$elm$json$Json$Decode$bool);
};
var $author$project$Update$Wire$answer = $elm$json$Json$Decode$oneOf(
	_List_fromArray(
		[
			A3(
			$elm$json$Json$Decode$map2,
			$author$project$Update$Types$Said,
			A2(
				$elm$json$Json$Decode$field,
				'lines',
				$elm$json$Json$Decode$list($elm$json$Json$Decode$string)),
			A2($elm$json$Json$Decode$field, 'end', $elm$json$Json$Decode$string)),
			A2(
			$elm$json$Json$Decode$map,
			function (_v0) {
				return $author$project$Update$Types$Gone;
			},
			A2(
				$elm$json$Json$Decode$field,
				'gone',
				$author$project$Update$Wire$exactly(true))),
			A2(
			$elm$json$Json$Decode$map,
			function (_v1) {
				return $author$project$Update$Types$NoAnswer;
			},
			A2(
				$elm$json$Json$Decode$field,
				'noAnswer',
				$author$project$Update$Wire$exactly(true)))
		]));
var $author$project$Update$Wire$backCause = function (cause) {
	switch (cause) {
		case 'several':
			return 'more than one unit\'s console is on USB, and the editor can\'t tell which is this one: unplug the others';
		case 'other':
			return 'no console on USB is this unit\'s: unplug the other units';
		case 'busy':
			return 'it still answers busy';
		case 'silent':
			return 'its console doesn\'t answer';
		default:
			return 'its console is not on USB';
	}
};
var $elm$json$Json$Decode$map3 = _Json_map3;
var $author$project$Update$Wire$problem = function (reason) {
	switch (reason) {
		case 'several':
			return 'More than one new STM32 DFU device is on USB: unplug the others, then press WRITE AGAIN';
		case 'stale':
			return 'That DFU device was already there before the unit restarted into update mode, so it isn\'t this unit: press WRITE AGAIN and pick the new one';
		default:
			return 'No new STM32 DFU device came up (' + (reason + ')');
	}
};
var $author$project$Update$Types$Progress = F2(
	function (done, total) {
		return {au: done, am: total};
	});
var $author$project$Update$Wire$progress = function (key) {
	return A3(
		$elm$json$Json$Decode$map2,
		$author$project$Update$Types$Progress,
		A2($elm$json$Json$Decode$field, key, $elm$json$Json$Decode$int),
		A2($elm$json$Json$Decode$field, 'total', $elm$json$Json$Decode$int));
};
var $author$project$Update$Types$Release = F9(
	function (version, seal, format, binSize, bk2Size, binSha, bk2Sha, binCrc, source) {
		return {ff: binCrc, fg: binSha, fh: binSize, fi: bk2Sha, dR: bk2Size, d5: format, dx: seal, dB: source, b5: version};
	});
var $elm$json$Json$Decode$map7 = _Json_map7;
var $author$project$Update$Types$Chosen = 1;
var $author$project$Update$Wire$source = A2(
	$elm$json$Json$Decode$andThen,
	function (text) {
		switch (text) {
			case 'chosen':
				return $elm$json$Json$Decode$succeed(1);
			case 'latest':
				return $elm$json$Json$Decode$succeed(0);
			default:
				return $elm$json$Json$Decode$fail('not a source: ' + text);
		}
	},
	A2($elm$json$Json$Decode$field, 'source', $elm$json$Json$Decode$string));
var $author$project$Update$Wire$release = A2(
	$elm$json$Json$Decode$andThen,
	function (mk) {
		return A3(
			$elm$json$Json$Decode$map2,
			mk,
			A2($elm$json$Json$Decode$field, 'binCrc', $elm$json$Json$Decode$string),
			$author$project$Update$Wire$source);
	},
	A8(
		$elm$json$Json$Decode$map7,
		F7(
			function (value, seal, format, binSize, bk2Size, binSha, bk2Sha) {
				return F2(
					function (binCrc, src) {
						return A9($author$project$Update$Types$Release, value, seal, format, binSize, bk2Size, binSha, bk2Sha, binCrc, src);
					});
			}),
		A2($elm$json$Json$Decode$field, 'version', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'seal', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'format', $elm$json$Json$Decode$int),
		A2($elm$json$Json$Decode$field, 'binSize', $elm$json$Json$Decode$int),
		A2($elm$json$Json$Decode$field, 'bk2Size', $elm$json$Json$Decode$int),
		A2($elm$json$Json$Decode$field, 'binSha', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'bk2Sha', $elm$json$Json$Decode$string)));
var $author$project$Update$Types$TInstall = 7;
var $author$project$Update$Types$TProject = 1;
var $author$project$Update$Types$TSave = 2;
var $author$project$Update$Types$TSelf = 5;
var $author$project$Update$Types$TStatus = 0;
var $author$project$Update$Types$TVerify = 8;
var $author$project$Update$Wire$ticket = A2(
	$elm$json$Json$Decode$andThen,
	function (text) {
		switch (text) {
			case 'status':
				return $elm$json$Json$Decode$succeed(0);
			case 'project':
				return $elm$json$Json$Decode$succeed(1);
			case 'save':
				return $elm$json$Json$Decode$succeed(2);
			case 'putbin':
				return $elm$json$Json$Decode$succeed(4);
			case 'self':
				return $elm$json$Json$Decode$succeed(5);
			case 'put':
				return $elm$json$Json$Decode$succeed(3);
			case 'dfu':
				return $elm$json$Json$Decode$succeed(6);
			case 'install':
				return $elm$json$Json$Decode$succeed(7);
			case 'verify':
				return $elm$json$Json$Decode$succeed(8);
			default:
				return $elm$json$Json$Decode$fail('not a request id: ' + text);
		}
	},
	$elm$json$Json$Decode$string);
var $author$project$Update$Types$Cut = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Update$Types$GuardRefused = function (a) {
	return {$: 4, a: a};
};
var $author$project$Update$Types$LeaveFail = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$Types$Refused = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Update$Types$Unopenable = {$: 1};
var $author$project$Update$Wire$writeFault = F3(
	function (kind, detail, started) {
		switch (kind) {
			case 'unopenable':
				return $elm$json$Json$Decode$succeed(
					$author$project$Update$Types$WriteDone($author$project$Update$Types$Unopenable));
			case 'refused':
				return $elm$json$Json$Decode$succeed(
					$author$project$Update$Types$WriteDone(
						A2($author$project$Update$Types$Refused, started, detail)));
			case 'guard':
				return $elm$json$Json$Decode$succeed(
					$author$project$Update$Types$WriteDone(
						$author$project$Update$Types$GuardRefused(detail)));
			case 'lost':
				return $elm$json$Json$Decode$succeed(
					$author$project$Update$Types$WriteDone(
						A2($author$project$Update$Types$Cut, started, detail)));
			case 'leave':
				return $elm$json$Json$Decode$succeed(
					$author$project$Update$Types$WriteDone(
						$author$project$Update$Types$LeaveFail(detail)));
			default:
				return $elm$json$Json$Decode$fail('not a write fault: ' + kind);
		}
	});
var $author$project$Update$Wire$event = A2(
	$elm$json$Json$Decode$andThen,
	function (op) {
		switch (op) {
			case 'begun':
				return A4(
					$elm$json$Json$Decode$map3,
					F3(
						function (open, webusb, win) {
							return $author$project$Update$Types$Begun(
								{gd: open, e4: webusb, e7: win});
						}),
					A2($elm$json$Json$Decode$field, 'open', $elm$json$Json$Decode$bool),
					A2($elm$json$Json$Decode$field, 'webusb', $elm$json$Json$Decode$bool),
					A2($elm$json$Json$Decode$field, 'windows', $elm$json$Json$Decode$bool));
			case 'release':
				return $elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							A2(
							$elm$json$Json$Decode$map,
							A2($elm$core$Basics$composeR, $elm$core$Result$Ok, $author$project$Update$Types$ReleaseIs),
							A2($elm$json$Json$Decode$field, 'release', $author$project$Update$Wire$release)),
							A2(
							$elm$json$Json$Decode$map,
							function (_v1) {
								return $author$project$Update$Types$ReleaseCancelled;
							},
							A2(
								$elm$json$Json$Decode$field,
								'cancelled',
								$author$project$Update$Wire$exactly(true))),
							A2(
							$elm$json$Json$Decode$map,
							A2($elm$core$Basics$composeR, $elm$core$Result$Err, $author$project$Update$Types$ReleaseIs),
							A2($elm$json$Json$Decode$field, 'detail', $elm$json$Json$Decode$string))
						]));
			case 'answer':
				return $elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							A2(
							$elm$json$Json$Decode$andThen,
							function (_v2) {
								return A2(
									$elm$json$Json$Decode$map,
									$author$project$Update$Types$Unsent,
									A2($elm$json$Json$Decode$field, 'id', $author$project$Update$Wire$ticket));
							},
							A2(
								$elm$json$Json$Decode$field,
								'unsent',
								$author$project$Update$Wire$exactly(true))),
							A2(
							$elm$json$Json$Decode$map,
							$author$project$Update$Types$OtherOnLink,
							A2(
								$elm$json$Json$Decode$field,
								'other',
								$elm$json$Json$Decode$nullable($elm$json$Json$Decode$string))),
							A3(
							$elm$json$Json$Decode$map2,
							$author$project$Update$Types$Answered,
							A2($elm$json$Json$Decode$field, 'id', $author$project$Update$Wire$ticket),
							$author$project$Update$Wire$answer)
						]));
			case 'copied':
				return A2(
					$elm$json$Json$Decode$map,
					$author$project$Update$Types$Copied,
					$author$project$Update$Wire$progress('sent'));
			case 'written':
				return A2(
					$elm$json$Json$Decode$map,
					$author$project$Update$Types$Written,
					$author$project$Update$Wire$progress('done'));
			case 'device':
				return $elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							A2(
							$elm$json$Json$Decode$map,
							function (_v3) {
								return $author$project$Update$Types$DeviceIs($author$project$Update$Types$Found);
							},
							A2(
								$elm$json$Json$Decode$field,
								'found',
								$author$project$Update$Wire$exactly(true))),
							A2(
							$elm$json$Json$Decode$map,
							function (_v4) {
								return $author$project$Update$Types$DeviceIs($author$project$Update$Types$NoWebUsb);
							},
							A2(
								$elm$json$Json$Decode$field,
								'unsupported',
								$author$project$Update$Wire$exactly(true))),
							A2(
							$elm$json$Json$Decode$map,
							function (_v5) {
								return $author$project$Update$Types$DeviceIs($author$project$Update$Types$Cancelled);
							},
							A2(
								$elm$json$Json$Decode$field,
								'cancelled',
								$author$project$Update$Wire$exactly(true))),
							A2(
							$elm$json$Json$Decode$map,
							A2(
								$elm$core$Basics$composeR,
								$author$project$Update$Wire$problem,
								A2($elm$core$Basics$composeR, $author$project$Update$Types$Wrong, $author$project$Update$Types$DeviceIs)),
							A2($elm$json$Json$Decode$field, 'problem', $elm$json$Json$Decode$string)),
							A2(
							$elm$json$Json$Decode$map,
							function (_v6) {
								return $author$project$Update$Types$DeviceIs($author$project$Update$Types$NotFound);
							},
							A2(
								$elm$json$Json$Decode$field,
								'found',
								$author$project$Update$Wire$exactly(false)))
						]));
			case 'write':
				return $elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							A2(
							$elm$json$Json$Decode$map,
							function (_v7) {
								return $author$project$Update$Types$WriteDone($author$project$Update$Types$WriteOk);
							},
							A2(
								$elm$json$Json$Decode$field,
								'ok',
								$author$project$Update$Wire$exactly(true))),
							A2(
							$elm$json$Json$Decode$andThen,
							$elm$core$Basics$identity,
							A4(
								$elm$json$Json$Decode$map3,
								$author$project$Update$Wire$writeFault,
								A2($elm$json$Json$Decode$field, 'fault', $elm$json$Json$Decode$string),
								A2($elm$json$Json$Decode$field, 'detail', $elm$json$Json$Decode$string),
								A2($elm$json$Json$Decode$field, 'started', $elm$json$Json$Decode$bool)))
						]));
			case 'back':
				return $elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							A2(
							$elm$json$Json$Decode$map,
							A2(
								$elm$core$Basics$composeR,
								$author$project$Update$Wire$backCause,
								A2($elm$core$Basics$composeR, $elm$core$Result$Err, $author$project$Update$Types$BackDone)),
							A2($elm$json$Json$Decode$field, 'cause', $elm$json$Json$Decode$string)),
							A2(
							$elm$json$Json$Decode$map,
							A2($elm$core$Basics$composeR, $elm$core$Result$Ok, $author$project$Update$Types$BackDone),
							$author$project$Update$Wire$answer)
						]));
			case 'mismatch':
				return A2(
					$elm$json$Json$Decode$map,
					$author$project$Update$Types$Mismatch,
					A2($elm$json$Json$Decode$field, 'detail', $elm$json$Json$Decode$string));
			case 'ended':
				return A2(
					$elm$json$Json$Decode$map,
					$author$project$Update$Types$Ended,
					A2($elm$json$Json$Decode$field, 'link', $elm$json$Json$Decode$string));
			case 'latest':
				return $elm$json$Json$Decode$succeed($author$project$Update$Types$Unrelated);
			default:
				return $elm$json$Json$Decode$fail('not an update event: ' + op);
		}
	},
	A2($elm$json$Json$Decode$field, 'op', $elm$json$Json$Decode$string));
var $author$project$Update$Wire$decode = function (value) {
	var _v0 = A2($elm$json$Json$Decode$decodeValue, $author$project$Update$Wire$event, value);
	if (!_v0.$) {
		var decoded = _v0.a;
		return decoded;
	} else {
		var err = _v0.a;
		return $author$project$Update$Types$Garbled(
			'an answer the editor can\'t read (' + (A2(
				$elm$core$String$left,
				160,
				$elm$json$Json$Decode$errorToString(err)) + ')'));
	}
};
var $author$project$Update$endedLink = function (event) {
	switch (event.$) {
		case 10:
			var link = event.a;
			return $elm$core$Maybe$Just(link);
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 2:
			return $elm$core$Maybe$Nothing;
		case 3:
			return $elm$core$Maybe$Nothing;
		case 4:
			return $elm$core$Maybe$Nothing;
		case 5:
			return $elm$core$Maybe$Nothing;
		case 6:
			return $elm$core$Maybe$Nothing;
		case 7:
			return $elm$core$Maybe$Nothing;
		case 8:
			return $elm$core$Maybe$Nothing;
		case 9:
			return $elm$core$Maybe$Nothing;
		case 11:
			return $elm$core$Maybe$Nothing;
		case 12:
			return $elm$core$Maybe$Nothing;
		case 13:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Types$AfterFlash = 1;
var $author$project$Update$Types$Ask = F5(
	function (a, b, c, d, e) {
		return {$: 3, a: a, b: b, c: c, d: d, e: e};
	});
var $author$project$Update$Types$Back = F3(
	function (a, b, c) {
		return {$: 10, a: a, b: b, c: c};
	});
var $author$project$Update$Types$Checking = {$: 0};
var $author$project$Update$Types$ChooseFiles = {$: 2};
var $author$project$Update$Types$Choosing = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Update$Types$Closing = {$: 10};
var $author$project$Update$Types$Confirm = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Update$Types$Discarding = {$: 3};
var $author$project$Update$Types$End = {$: 13};
var $author$project$Update$Types$Got = function (a) {
	return {$: 1, a: a};
};
var $author$project$Update$Types$PickCancelled = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$Types$PickDevice = {$: 8};
var $author$project$Update$Types$PickPort = {$: 11};
var $author$project$Update$Types$PickingDevice = function (a) {
	return {$: 12, a: a};
};
var $author$project$Update$Types$Post = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Update$Types$Pre = function (a) {
	return {$: 0, a: a};
};
var $author$project$Update$Types$Ready = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Update$Types$Running = F3(
	function (a, b, c) {
		return {$: 5, a: a, b: b, c: c};
	});
var $author$project$Update$Types$Saving = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$Types$StoppedBefore = F3(
	function (a, b, c) {
		return {$: 7, a: a, b: b, c: c};
	});
var $author$project$Update$Types$Touched = 1;
var $author$project$Update$Types$Untouched = 0;
var $author$project$Update$Types$stoppedAfterOf = function (stage) {
	switch (stage.$) {
		case 8:
			var unit = stage.a;
			var release = stage.b;
			var bk2 = stage.c;
			var failure = stage.d;
			return $elm$core$Maybe$Just(
				_Utils_Tuple3(
					unit,
					release,
					_Utils_Tuple2(bk2, failure)));
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 2:
			return $elm$core$Maybe$Nothing;
		case 3:
			return $elm$core$Maybe$Nothing;
		case 4:
			return $elm$core$Maybe$Nothing;
		case 5:
			return $elm$core$Maybe$Nothing;
		case 6:
			return $elm$core$Maybe$Nothing;
		case 7:
			return $elm$core$Maybe$Nothing;
		case 9:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Types$Restarting = {$: 0};
var $author$project$Update$Types$RestartingSelf = {$: 1};
var $author$project$Update$Hand$waitAgain = F2(
	function (unit, failure) {
		var _v0 = _Utils_Tuple2(failure, unit.dy);
		switch (_v0.a.$) {
			case 5:
				return _Utils_Tuple2($author$project$Update$Types$RestartingSelf, 180);
			case 6:
				if (!_v0.b.$) {
					return _Utils_Tuple2($author$project$Update$Types$RestartingSelf, 180);
				} else {
					var _v1 = _v0.b;
					return _Utils_Tuple2($author$project$Update$Types$Restarting, 120);
				}
			case 0:
				return _Utils_Tuple2($author$project$Update$Types$Restarting, 120);
			case 1:
				return _Utils_Tuple2($author$project$Update$Types$Restarting, 120);
			case 2:
				return _Utils_Tuple2($author$project$Update$Types$Restarting, 120);
			case 3:
				return _Utils_Tuple2($author$project$Update$Types$Restarting, 120);
			default:
				return _Utils_Tuple2($author$project$Update$Types$Restarting, 120);
		}
	});
var $author$project$Update$Hand$afterAgain = function (stage) {
	return A2(
		$elm$core$Maybe$andThen,
		function (_v0) {
			var unit = _v0.a;
			var release = _v0.b;
			var _v1 = _v0.c;
			var bk2 = _v1.a;
			var failure = _v1.b;
			var _v2 = A2($author$project$Update$Hand$waitAgain, unit, failure);
			var wait = _v2.a;
			var secs = _v2.b;
			var again = $elm$core$Maybe$Just(
				_Utils_Tuple2(
					A3(
						$author$project$Update$Types$Running,
						unit,
						release,
						A2($author$project$Update$Types$Post, bk2, wait)),
					_List_fromArray(
						[
							A3($author$project$Update$Types$Back, secs, false, unit.U)
						])));
			switch (failure.$) {
				case 0:
					return $elm$core$Maybe$Nothing;
				case 1:
					return again;
				case 2:
					return again;
				case 3:
					return again;
				case 4:
					return again;
				case 5:
					return again;
				default:
					return again;
			}
		},
		$author$project$Update$Types$stoppedAfterOf(stage));
};
var $author$project$Update$Types$runningOf = function (stage) {
	switch (stage.$) {
		case 5:
			var unit = stage.a;
			var release = stage.b;
			var run = stage.c;
			return $elm$core$Maybe$Just(
				_Utils_Tuple3(unit, release, run));
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 2:
			return $elm$core$Maybe$Nothing;
		case 3:
			return $elm$core$Maybe$Nothing;
		case 4:
			return $elm$core$Maybe$Nothing;
		case 6:
			return $elm$core$Maybe$Nothing;
		case 7:
			return $elm$core$Maybe$Nothing;
		case 8:
			return $elm$core$Maybe$Nothing;
		case 9:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Types$byHandOf = function (stage) {
	var _v0 = $author$project$Update$Types$runningOf(stage);
	if (!_v0.$) {
		switch (_v0.a.c.$) {
			case 0:
				switch (_v0.a.c.a.$) {
					case 11:
						var _v1 = _v0.a;
						var unit = _v1.a;
						var release = _v1.b;
						var bk2 = _v1.c.a.a;
						return $elm$core$Maybe$Just(
							_Utils_Tuple3(unit, release, bk2));
					case 12:
						var _v2 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 0:
						var _v3 = _v0.a;
						var _v4 = _v3.c.a;
						return $elm$core$Maybe$Nothing;
					case 1:
						var _v5 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 2:
						var _v6 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 3:
						var _v7 = _v0.a;
						var _v8 = _v7.c.a;
						return $elm$core$Maybe$Nothing;
					case 4:
						var _v9 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 5:
						var _v10 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 6:
						var _v11 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 7:
						var _v12 = _v0.a;
						var _v13 = _v12.c.a;
						return $elm$core$Maybe$Nothing;
					case 8:
						var _v14 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 9:
						var _v15 = _v0.a;
						return $elm$core$Maybe$Nothing;
					default:
						var _v16 = _v0.a;
						return $elm$core$Maybe$Nothing;
				}
			case 1:
				var _v17 = _v0.a;
				var _v18 = _v17.c;
				return $elm$core$Maybe$Nothing;
			default:
				var _v19 = _v0.a;
				var _v20 = _v19.c;
				return $elm$core$Maybe$Nothing;
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Types$confirmOf = function (stage) {
	switch (stage.$) {
		case 4:
			var unit = stage.a;
			var release = stage.b;
			return $elm$core$Maybe$Just(
				_Utils_Tuple2(unit, release));
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 2:
			return $elm$core$Maybe$Nothing;
		case 3:
			return $elm$core$Maybe$Nothing;
		case 5:
			return $elm$core$Maybe$Nothing;
		case 6:
			return $elm$core$Maybe$Nothing;
		case 7:
			return $elm$core$Maybe$Nothing;
		case 8:
			return $elm$core$Maybe$Nothing;
		case 9:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Hand$inUpdateMode = function (failure) {
	switch (failure.$) {
		case 2:
			var bk2 = failure.a;
			return $elm$core$Maybe$Just(
				{b9: bk2, ck: 0});
		case 3:
			var inDfu = failure.a;
			return $elm$core$Maybe$Just(inDfu);
		case 4:
			var inDfu = failure.a;
			return $elm$core$Maybe$Just(inDfu);
		case 5:
			var inDfu = failure.a;
			return $elm$core$Maybe$Just(inDfu);
		case 6:
			var inDfu = failure.a;
			return $elm$core$Maybe$Just(inDfu);
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 7:
			return $elm$core$Maybe$Nothing;
		case 8:
			return $elm$core$Maybe$Nothing;
		case 9:
			return $elm$core$Maybe$Nothing;
		case 10:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Types$pickingOf = function (stage) {
	var _v0 = $author$project$Update$Types$runningOf(stage);
	if (!_v0.$) {
		switch (_v0.a.c.$) {
			case 0:
				switch (_v0.a.c.a.$) {
					case 12:
						var _v1 = _v0.a;
						var unit = _v1.a;
						var release = _v1.b;
						var bk2 = _v1.c.a.a;
						return $elm$core$Maybe$Just(
							_Utils_Tuple3(unit, release, bk2));
					case 0:
						var _v2 = _v0.a;
						var _v3 = _v2.c.a;
						return $elm$core$Maybe$Nothing;
					case 1:
						var _v4 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 2:
						var _v5 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 3:
						var _v6 = _v0.a;
						var _v7 = _v6.c.a;
						return $elm$core$Maybe$Nothing;
					case 4:
						var _v8 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 5:
						var _v9 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 6:
						var _v10 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 7:
						var _v11 = _v0.a;
						var _v12 = _v11.c.a;
						return $elm$core$Maybe$Nothing;
					case 8:
						var _v13 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 9:
						var _v14 = _v0.a;
						return $elm$core$Maybe$Nothing;
					case 10:
						var _v15 = _v0.a;
						return $elm$core$Maybe$Nothing;
					default:
						var _v16 = _v0.a;
						return $elm$core$Maybe$Nothing;
				}
			case 1:
				var _v17 = _v0.a;
				var _v18 = _v17.c;
				return $elm$core$Maybe$Nothing;
			default:
				var _v19 = _v0.a;
				var _v20 = _v19.c;
				return $elm$core$Maybe$Nothing;
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Types$readyOf = function (stage) {
	switch (stage.$) {
		case 2:
			var unit = stage.a;
			var rel = stage.b;
			return $elm$core$Maybe$Just(
				_Utils_Tuple2(unit, rel));
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 3:
			return $elm$core$Maybe$Nothing;
		case 4:
			return $elm$core$Maybe$Nothing;
		case 5:
			return $elm$core$Maybe$Nothing;
		case 6:
			return $elm$core$Maybe$Nothing;
		case 7:
			return $elm$core$Maybe$Nothing;
		case 8:
			return $elm$core$Maybe$Nothing;
		case 9:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Step$status = F3(
	function (unit, ticket, delay) {
		return A5($author$project$Update$Types$Ask, ticket, 'status', 2000, delay, unit);
	});
var $author$project$Update$Types$stoppedBeforeOf = function (stage) {
	switch (stage.$) {
		case 7:
			var unit = stage.a;
			var release = stage.b;
			var failure = stage.c;
			return $elm$core$Maybe$Just(
				_Utils_Tuple3(unit, release, failure));
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Nothing;
		case 2:
			return $elm$core$Maybe$Nothing;
		case 3:
			return $elm$core$Maybe$Nothing;
		case 4:
			return $elm$core$Maybe$Nothing;
		case 5:
			return $elm$core$Maybe$Nothing;
		case 6:
			return $elm$core$Maybe$Nothing;
		case 8:
			return $elm$core$Maybe$Nothing;
		case 9:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Hand$unsavedOf = function (stage) {
	var _v0 = $author$project$Update$Types$stoppedBeforeOf(stage);
	if (!_v0.$) {
		switch (_v0.a.c.$) {
			case 0:
				var _v1 = _v0.a;
				var unit = _v1.a;
				var release = _v1.b;
				var loaded = _v1.c.a;
				return $elm$core$Maybe$Just(
					_Utils_Tuple3(unit, release, loaded));
			case 1:
				var _v2 = _v0.a;
				return $elm$core$Maybe$Nothing;
			case 2:
				var _v3 = _v0.a;
				return $elm$core$Maybe$Nothing;
			case 3:
				var _v4 = _v0.a;
				return $elm$core$Maybe$Nothing;
			case 4:
				var _v5 = _v0.a;
				var _v6 = _v5.c;
				return $elm$core$Maybe$Nothing;
			case 5:
				var _v7 = _v0.a;
				return $elm$core$Maybe$Nothing;
			case 6:
				var _v8 = _v0.a;
				var _v9 = _v8.c;
				return $elm$core$Maybe$Nothing;
			case 7:
				var _v10 = _v0.a;
				return $elm$core$Maybe$Nothing;
			case 8:
				var _v11 = _v0.a;
				return $elm$core$Maybe$Nothing;
			case 9:
				var _v12 = _v0.a;
				return $elm$core$Maybe$Nothing;
			case 10:
				var _v13 = _v0.a;
				return $elm$core$Maybe$Nothing;
			default:
				var _v14 = _v0.a;
				return $elm$core$Maybe$Nothing;
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Hand$hand = F2(
	function (msg, model) {
		var fields = model;
		var ignore = _Utils_Tuple2(model, _List_Nil);
		var go = F2(
			function (stage, reqs) {
				return _Utils_Tuple2(
					_Utils_update(
						fields,
						{b: stage}),
					reqs);
			});
		var pickAgain = function (_v85) {
			var unit = _v85.a;
			var release = _v85.b;
			var failure = _v85.c;
			var _v84 = $author$project$Update$Hand$inUpdateMode(failure);
			if (!_v84.$) {
				var inDfu = _v84.a;
				return A2(
					go,
					A3(
						$author$project$Update$Types$Running,
						unit,
						release,
						$author$project$Update$Types$Pre(
							$author$project$Update$Types$PickingDevice(inDfu))),
					_List_fromArray(
						[$author$project$Update$Types$PickDevice]));
			} else {
				return ignore;
			}
		};
		switch (msg.$) {
			case 0:
				return ignore;
			case 1:
				var _v1 = $author$project$Update$Types$readyOf(fields.b);
				if (!_v1.$) {
					var _v2 = _v1.a;
					var unit = _v2.a;
					var rel = _v2.b;
					return A2(
						go,
						A2($author$project$Update$Types$Choosing, unit, rel),
						_List_fromArray(
							[$author$project$Update$Types$ChooseFiles]));
				} else {
					return ignore;
				}
			case 2:
				var _v3 = $author$project$Update$Types$readyOf(fields.b);
				if (!_v3.$) {
					switch (_v3.a.b.$) {
						case 1:
							var _v4 = _v3.a;
							var unit = _v4.a;
							var release = _v4.b.a;
							return A2(
								go,
								A2($author$project$Update$Types$Confirm, unit, release),
								_List_Nil);
						case 0:
							var _v5 = _v3.a;
							var _v6 = _v5.b;
							return ignore;
						default:
							var _v7 = _v3.a;
							return ignore;
					}
				} else {
					return ignore;
				}
			case 3:
				var _v8 = $author$project$Update$Types$confirmOf(fields.b);
				if (!_v8.$) {
					var _v9 = _v8.a;
					var unit = _v9.a;
					var release = _v9.b;
					var _v10 = fields.eq;
					if (!_v10) {
						return A2(
							go,
							A3(
								$author$project$Update$Types$Running,
								unit,
								release,
								$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
							_List_fromArray(
								[
									A3($author$project$Update$Step$status, unit.U, 0, 0)
								]));
					} else {
						return A2(
							go,
							A3(
								$author$project$Update$Types$Running,
								unit,
								release,
								$author$project$Update$Types$Pre(
									$author$project$Update$Types$PickingDevice(
										{b9: 1, ck: 1}))),
							_List_Nil);
					}
				} else {
					return ignore;
				}
			case 4:
				var _v11 = _Utils_Tuple3(
					$author$project$Update$Types$confirmOf(fields.b),
					$author$project$Update$Types$pickingOf(fields.b),
					$author$project$Update$Hand$unsavedOf(fields.b));
				if (!_v11.a.$) {
					var _v12 = _v11.a.a;
					var unit = _v12.a;
					var release = _v12.b;
					return A2(
						go,
						A2(
							$author$project$Update$Types$Ready,
							unit,
							$author$project$Update$Types$Got(release)),
						_List_Nil);
				} else {
					if (!_v11.b.$) {
						var _v13 = _v11.a;
						var _v14 = _v11.b.a;
						var unit = _v14.a;
						var release = _v14.b;
						var bk2 = _v14.c;
						return A2(
							go,
							A3(
								$author$project$Update$Types$StoppedBefore,
								unit,
								release,
								$author$project$Update$Types$PickCancelled(bk2)),
							_List_Nil);
					} else {
						if (!_v11.c.$) {
							var _v15 = _v11.a;
							var _v16 = _v11.b;
							var _v17 = _v11.c.a;
							var unit = _v17.a;
							var release = _v17.b;
							return A2(
								go,
								A2(
									$author$project$Update$Types$Ready,
									unit,
									$author$project$Update$Types$Got(release)),
								_List_Nil);
						} else {
							var _v18 = _v11.a;
							var _v19 = _v11.b;
							var _v20 = _v11.c;
							var _v21 = $author$project$Update$Types$byHandOf(fields.b);
							if (!_v21.$) {
								var _v22 = _v21.a;
								var unit = _v22.a;
								var release = _v22.b;
								return A2(
									go,
									A2(
										$author$project$Update$Types$Ready,
										unit,
										$author$project$Update$Types$Got(release)),
									_List_Nil);
							} else {
								return ignore;
							}
						}
					}
				}
			case 10:
				var _v23 = $author$project$Update$Hand$unsavedOf(fields.b);
				if (!_v23.$) {
					var _v24 = _v23.a;
					var unit = _v24.a;
					var release = _v24.b;
					return A2(
						go,
						A3(
							$author$project$Update$Types$Running,
							unit,
							release,
							$author$project$Update$Types$Pre(
								$author$project$Update$Types$Saving(false))),
						_List_fromArray(
							[
								A5($author$project$Update$Types$Ask, 2, 'ed project save', 15000, 0, unit.U)
							]));
				} else {
					return ignore;
				}
			case 11:
				var _v25 = $author$project$Update$Hand$unsavedOf(fields.b);
				if (!_v25.$) {
					if (!_v25.a.c.$) {
						var _v26 = _v25.a;
						var unit = _v26.a;
						var release = _v26.b;
						var loaded = _v26.c.a;
						return A2(
							go,
							A3(
								$author$project$Update$Types$Running,
								unit,
								release,
								$author$project$Update$Types$Pre($author$project$Update$Types$Discarding)),
							_List_fromArray(
								[
									A5(
									$author$project$Update$Types$Ask,
									2,
									'ed project load ' + ($elm$core$String$fromInt(loaded.fQ) + (' ' + ($elm$core$String$fromInt(loaded.aL) + ' discard'))),
									15000,
									0,
									unit.U)
								]));
					} else {
						var _v27 = _v25.a;
						var _v28 = _v27.c;
						return ignore;
					}
				} else {
					return ignore;
				}
			case 5:
				var _v29 = _Utils_Tuple2(
					$author$project$Update$Types$pickingOf(fields.b),
					$author$project$Update$Types$stoppedBeforeOf(fields.b));
				if (!_v29.a.$) {
					return _Utils_Tuple2(
						model,
						_List_fromArray(
							[$author$project$Update$Types$PickDevice]));
				} else {
					if (!_v29.b.$) {
						var _v30 = _v29.a;
						var stopped = _v29.b.a;
						return pickAgain(stopped);
					} else {
						var _v31 = _v29.a;
						var _v32 = _v29.b;
						var _v33 = $author$project$Update$Types$byHandOf(fields.b);
						if (!_v33.$) {
							var _v34 = _v33.a;
							var unit = _v34.a;
							var release = _v34.b;
							var bk2 = _v34.c;
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									unit,
									release,
									$author$project$Update$Types$Pre(
										$author$project$Update$Types$PickingDevice(
											{b9: bk2, ck: 0}))),
								_List_fromArray(
									[$author$project$Update$Types$PickDevice]));
						} else {
							return ignore;
						}
					}
				}
			case 6:
				var _v35 = _Utils_Tuple2(
					$author$project$Update$Types$stoppedBeforeOf(fields.b),
					$author$project$Update$Types$stoppedAfterOf(fields.b));
				if (!_v35.a.$) {
					var stopped = _v35.a.a;
					return pickAgain(stopped);
				} else {
					if (!_v35.b.$) {
						switch (_v35.b.a.c.b.$) {
							case 0:
								var _v36 = _v35.a;
								var _v37 = _v35.b.a;
								var unit = _v37.a;
								var release = _v37.b;
								var _v38 = _v37.c;
								var bk2 = _v38.a;
								return A2(
									go,
									A3(
										$author$project$Update$Types$Running,
										unit,
										release,
										$author$project$Update$Types$Pre(
											$author$project$Update$Types$PickingDevice(
												{b9: bk2, ck: 1}))),
									_List_fromArray(
										[$author$project$Update$Types$PickDevice]));
							case 1:
								var _v39 = _v35.a;
								var _v40 = _v35.b.a;
								var _v41 = _v40.c;
								return ignore;
							case 2:
								var _v42 = _v35.a;
								var _v43 = _v35.b.a;
								var _v44 = _v43.c;
								return ignore;
							case 3:
								var _v45 = _v35.a;
								var _v46 = _v35.b.a;
								var _v47 = _v46.c;
								return ignore;
							case 4:
								var _v48 = _v35.a;
								var _v49 = _v35.b.a;
								var _v50 = _v49.c;
								return ignore;
							case 5:
								var _v51 = _v35.a;
								var _v52 = _v35.b.a;
								var _v53 = _v52.c;
								return ignore;
							default:
								var _v54 = _v35.a;
								var _v55 = _v35.b.a;
								var _v56 = _v55.c;
								return ignore;
						}
					} else {
						var _v57 = _v35.a;
						var _v58 = _v35.b;
						return ignore;
					}
				}
			case 7:
				return A2(
					$elm$core$Maybe$withDefault,
					ignore,
					A2(
						$elm$core$Maybe$map,
						function (_v59) {
							var stage = _v59.a;
							var reqs = _v59.b;
							return A2(go, stage, reqs);
						},
						$author$project$Update$Hand$afterAgain(fields.b)));
			case 8:
				var _v60 = $author$project$Update$Types$stoppedBeforeOf(fields.b);
				if (!_v60.$) {
					var _v61 = _v60.a;
					var unit = _v61.a;
					var release = _v61.b;
					var failure = _v61.c;
					switch (failure.$) {
						case 0:
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									unit,
									release,
									$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, unit.U, 0, 0)
									]));
						case 1:
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									unit,
									release,
									$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, unit.U, 0, 0)
									]));
						case 7:
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									unit,
									release,
									$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, unit.U, 0, 0)
									]));
						case 2:
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									unit,
									release,
									$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, unit.U, 0, 0)
									]));
						case 8:
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									unit,
									release,
									$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, unit.U, 0, 0)
									]));
						case 9:
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									unit,
									release,
									$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, unit.U, 0, 0)
									]));
						case 10:
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									unit,
									release,
									$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, unit.U, 0, 0)
									]));
						case 11:
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									unit,
									release,
									$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, unit.U, 0, 0)
									]));
						case 3:
							return ignore;
						case 4:
							return ignore;
						case 5:
							return ignore;
						default:
							return ignore;
					}
				} else {
					return A2(
						$elm$core$Maybe$withDefault,
						ignore,
						A2(
							$elm$core$Maybe$map,
							function (_v63) {
								var stage = _v63.a;
								var reqs = _v63.b;
								return A2(go, stage, reqs);
							},
							$author$project$Update$Hand$afterAgain(fields.b)));
				}
			case 9:
				var _v64 = $author$project$Update$Types$stoppedAfterOf(fields.b);
				if (!_v64.$) {
					var _v65 = _v64.a;
					var unit = _v65.a;
					var release = _v65.b;
					var _v66 = _v65.c;
					var bk2 = _v66.a;
					var failure = _v66.b;
					var _v67 = A2($author$project$Update$Hand$waitAgain, unit, failure);
					var wait = _v67.a;
					var secs = _v67.b;
					return A2(
						go,
						A3(
							$author$project$Update$Types$Running,
							unit,
							release,
							A2($author$project$Update$Types$Post, bk2, wait)),
						_List_fromArray(
							[
								$author$project$Update$Types$PickPort,
								A3($author$project$Update$Types$Back, secs, false, unit.U)
							]));
				} else {
					return ignore;
				}
			case 12:
				var _v68 = $author$project$Update$Types$stoppedBeforeOf(fields.b);
				if (!_v68.$) {
					switch (_v68.a.c.$) {
						case 8:
							var _v69 = _v68.a;
							var unit = _v69.a;
							var release = _v69.b;
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									_Utils_update(
										unit,
										{dy: $elm$core$Maybe$Nothing}),
									release,
									$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, unit.U, 0, 0)
									]));
						case 9:
							var _v70 = _v68.a;
							var unit = _v70.a;
							var release = _v70.b;
							return A2(
								go,
								A3(
									$author$project$Update$Types$Running,
									_Utils_update(
										unit,
										{dy: $elm$core$Maybe$Nothing}),
									release,
									$author$project$Update$Types$Pre($author$project$Update$Types$Checking)),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, unit.U, 0, 0)
									]));
						case 0:
							var _v71 = _v68.a;
							return ignore;
						case 1:
							var _v72 = _v68.a;
							return ignore;
						case 2:
							var _v73 = _v68.a;
							return ignore;
						case 3:
							var _v74 = _v68.a;
							return ignore;
						case 4:
							var _v75 = _v68.a;
							var _v76 = _v75.c;
							return ignore;
						case 5:
							var _v77 = _v68.a;
							return ignore;
						case 6:
							var _v78 = _v68.a;
							var _v79 = _v78.c;
							return ignore;
						case 7:
							var _v80 = _v68.a;
							return ignore;
						case 10:
							var _v81 = _v68.a;
							return ignore;
						default:
							var _v82 = _v68.a;
							return ignore;
					}
				} else {
					return ignore;
				}
			default:
				var closing = A2(
					go,
					$author$project$Update$Types$Closing,
					_List_fromArray(
						[$author$project$Update$Types$End]));
				var _v83 = fields.b;
				switch (_v83.$) {
					case 5:
						return ignore;
					case 10:
						return ignore;
					case 3:
						return ignore;
					case 0:
						return closing;
					case 1:
						return closing;
					case 2:
						return closing;
					case 4:
						return closing;
					case 6:
						return closing;
					case 7:
						return closing;
					case 8:
						return closing;
					default:
						return closing;
				}
		}
	});
var $author$project$Update$holding = function (_v0) {
	var fields = _v0;
	var _v1 = $author$project$Update$Types$runningOf(fields.b);
	if (!_v1.$) {
		switch (_v1.a.c.$) {
			case 0:
				switch (_v1.a.c.a.$) {
					case 0:
						var _v2 = _v1.a;
						var _v3 = _v2.c.a;
						return false;
					case 1:
						var _v4 = _v1.a;
						return false;
					case 2:
						var _v5 = _v1.a;
						return true;
					case 3:
						var _v6 = _v1.a;
						var _v7 = _v6.c.a;
						return true;
					case 4:
						var _v8 = _v1.a;
						return true;
					case 5:
						var _v9 = _v1.a;
						return true;
					case 6:
						var _v10 = _v1.a;
						return true;
					case 7:
						var _v11 = _v1.a;
						var _v12 = _v11.c.a;
						return true;
					case 8:
						var _v13 = _v1.a;
						return true;
					case 9:
						var _v14 = _v1.a;
						return true;
					case 10:
						var _v15 = _v1.a;
						return true;
					case 11:
						var _v16 = _v1.a;
						return true;
					default:
						var _v17 = _v1.a;
						return true;
				}
			case 1:
				var _v18 = _v1.a;
				var _v19 = _v18.c;
				return true;
			default:
				var _v20 = _v1.a;
				var _v21 = _v20.c;
				return true;
		}
	} else {
		return false;
	}
};
var $author$project$Update$Types$FetchLatest = {$: 1};
var $author$project$Update$Types$Fetching = {$: 0};
var $author$project$Update$Types$GarbledAfter = function (a) {
	return {$: 4, a: a};
};
var $author$project$Update$Types$GarbledBefore = function (a) {
	return {$: 7, a: a};
};
var $author$project$Update$Types$NoLink = {$: 9};
var $author$project$Update$Types$OtherUnit = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$Types$OtherUnitBefore = function (a) {
	return {$: 10, a: a};
};
var $author$project$Update$Types$Reading = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Update$Types$Staged = 0;
var $author$project$Update$Types$StoppedAfter = F4(
	function (a, b, c, d) {
		return {$: 8, a: a, b: b, c: c, d: d};
	});
var $author$project$Update$Step$answerFor = F2(
	function (ticket, incoming) {
		return A2(
			$elm$core$Maybe$andThen,
			function (_v0) {
				var got = _v0.a;
				var answer = _v0.b;
				return _Utils_eq(got, ticket) ? $elm$core$Maybe$Just(answer) : $elm$core$Maybe$Nothing;
			},
			incoming.bq);
	});
var $author$project$Update$Step$classify = function (event) {
	var none = {bq: $elm$core$Maybe$Nothing, as: $elm$core$Maybe$Nothing, b8: $elm$core$Maybe$Nothing, br: $elm$core$Maybe$Nothing, ce: false, a$: $elm$core$Maybe$Nothing, bx: $elm$core$Maybe$Nothing, cu: $elm$core$Maybe$Nothing, bS: $elm$core$Maybe$Nothing, b4: $elm$core$Maybe$Nothing, cM: $elm$core$Maybe$Nothing, cN: $elm$core$Maybe$Nothing};
	switch (event.$) {
		case 0:
			var carried = event.a;
			return _Utils_update(
				none,
				{
					b8: $elm$core$Maybe$Just(carried)
				});
		case 1:
			var carried = event.a;
			return _Utils_update(
				none,
				{
					bS: $elm$core$Maybe$Just(carried)
				});
		case 2:
			return _Utils_update(
				none,
				{ce: true});
		case 3:
			var ticket = event.a;
			var answer = event.b;
			return _Utils_update(
				none,
				{
					bq: $elm$core$Maybe$Just(
						_Utils_Tuple2(ticket, answer))
				});
		case 4:
			var carried = event.a;
			return _Utils_update(
				none,
				{
					a$: $elm$core$Maybe$Just(carried)
				});
		case 5:
			var carried = event.a;
			return _Utils_update(
				none,
				{
					cN: $elm$core$Maybe$Just(carried)
				});
		case 6:
			var carried = event.a;
			return _Utils_update(
				none,
				{
					bx: $elm$core$Maybe$Just(carried)
				});
		case 7:
			var carried = event.a;
			return _Utils_update(
				none,
				{
					cM: $elm$core$Maybe$Just(carried)
				});
		case 8:
			var carried = event.a;
			return _Utils_update(
				none,
				{
					as: $elm$core$Maybe$Just(carried)
				});
		case 9:
			var why = event.a;
			return _Utils_update(
				none,
				{
					br: $elm$core$Maybe$Just(why)
				});
		case 11:
			var why = event.a;
			return _Utils_update(
				none,
				{
					br: $elm$core$Maybe$Just(why)
				});
		case 10:
			return none;
		case 12:
			return none;
		case 14:
			var id = event.a;
			return _Utils_update(
				none,
				{
					cu: $elm$core$Maybe$Just(id)
				});
		default:
			var ticket = event.a;
			return _Utils_update(
				none,
				{
					bq: $elm$core$Maybe$Just(
						_Utils_Tuple2(ticket, $author$project$Update$Types$Gone)),
					b4: $elm$core$Maybe$Just(ticket)
				});
	}
};
var $author$project$Update$Bootloader$Named = function (a) {
	return {$: 0, a: a};
};
var $author$project$Update$Bootloader$Unread = {$: 1};
var $author$project$Update$Bootloader$fromStatus = function (lines) {
	return $elm$core$List$head(
		A2(
			$elm$core$List$filterMap,
			function (line) {
				var _v0 = $elm$core$String$words(line);
				if ((_v0.b && (_v0.a === 'bootloader')) && _v0.b.b) {
					if (_v0.b.a === 'unknown') {
						var _v1 = _v0.b;
						return $elm$core$Maybe$Just($author$project$Update$Bootloader$Unread);
					} else {
						var _v2 = _v0.b;
						var version = _v2.a;
						return $elm$core$Maybe$Just(
							$author$project$Update$Bootloader$Named(version));
					}
				} else {
					return $elm$core$Maybe$Nothing;
				}
			},
			lines));
};
var $author$project$Update$Read$selfUpdateOf = function (lines) {
	return $elm$core$List$head(
		A2(
			$elm$core$List$filterMap,
			function (line) {
				var _v0 = $elm$core$String$words(line);
				if (((_v0.b && (_v0.a === 'selfupdate')) && _v0.b.b) && (!_v0.b.b.b)) {
					var _v1 = _v0.b;
					var number = _v1.a;
					return A2(
						$elm$core$Maybe$andThen,
						function (version) {
							return (version >= 1) ? $elm$core$Maybe$Just(
								{b5: version}) : $elm$core$Maybe$Nothing;
						},
						$elm$core$String$toInt(number));
				} else {
					return $elm$core$Maybe$Nothing;
				}
			},
			lines));
};
var $elm$core$String$toLower = _String_toLower;
var $author$project$Update$Read$unitId = function (text) {
	return (($elm$core$String$length(text) === 24) && A2($elm$core$String$all, $elm$core$Char$isHexDigit, text)) ? $elm$core$Maybe$Just(
		$elm$core$String$toLower(text)) : $elm$core$Maybe$Nothing;
};
var $author$project$Update$Read$readStatus = function (lines) {
	var after = function (key) {
		return A2(
			$elm$core$Maybe$map,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$String$dropLeft(
					$elm$core$String$length(key) + 1),
				$elm$core$String$trim),
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					$elm$core$String$startsWith(key + ' '),
					lines)));
	};
	return {
		b7: after('bank2'),
		dT: $author$project$Update$Bootloader$fromStatus(lines),
		fk: after('build'),
		er: A2($elm$core$List$member, 'state MODIFIED', lines),
		dy: $author$project$Update$Read$selfUpdateOf(lines),
		U: A2(
			$elm$core$Maybe$andThen,
			$author$project$Update$Read$unitId,
			after('unit'))
	};
};
var $author$project$Update$Step$reading = F3(
	function (maybeUnit, rel, fields) {
		var _v0 = _Utils_Tuple2(maybeUnit, rel);
		if (!_v0.a.$) {
			switch (_v0.b.$) {
				case 1:
					var unit = _v0.a.a;
					return _Utils_Tuple2(
						_Utils_update(
							fields,
							{
								b: A2($author$project$Update$Types$Ready, unit, rel)
							}),
						_List_Nil);
				case 2:
					var unit = _v0.a.a;
					return _Utils_Tuple2(
						_Utils_update(
							fields,
							{
								b: A2($author$project$Update$Types$Ready, unit, rel)
							}),
						_List_Nil);
				default:
					var _v1 = _v0.b;
					return _Utils_Tuple2(
						_Utils_update(
							fields,
							{
								b: A2($author$project$Update$Types$Reading, maybeUnit, rel)
							}),
						_List_Nil);
			}
		} else {
			var _v2 = _v0.a;
			return _Utils_Tuple2(
				_Utils_update(
					fields,
					{
						b: A2($author$project$Update$Types$Reading, maybeUnit, rel)
					}),
				_List_Nil);
		}
	});
var $author$project$Update$Types$Missing = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$Step$releaseState = function (result) {
	if (!result.$) {
		var rel = result.a;
		return $author$project$Update$Types$Got(rel);
	} else {
		var why = result.a;
		return $author$project$Update$Types$Missing(why);
	}
};
var $author$project$Update$Read$otherUnit = F2(
	function (unit, answer) {
		switch (answer.$) {
			case 0:
				var lines = answer.a;
				var _v1 = _Utils_Tuple2(
					unit.U,
					$author$project$Update$Read$readStatus(lines).U);
				if (!_v1.a.$) {
					if (!_v1.b.$) {
						var was = _v1.a.a;
						var now = _v1.b.a;
						return (!_Utils_eq(was, now)) ? $elm$core$Maybe$Just(now) : $elm$core$Maybe$Nothing;
					} else {
						var _v2 = _v1.b;
						return $elm$core$Maybe$Nothing;
					}
				} else {
					var _v3 = _v1.a;
					return $elm$core$Maybe$Nothing;
				}
			case 1:
				return $elm$core$Maybe$Nothing;
			default:
				return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Update$Types$CantOpen = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$Types$Copying = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$Types$CopyingBin = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$Types$CopyingLate = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$Types$Dfu = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$Types$DfuSilent = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$Types$Done = F3(
	function (a, b, c) {
		return {$: 6, a: a, b: b, c: c};
	});
var $author$project$Update$Types$EnterByHand = function (a) {
	return {$: 11, a: a};
};
var $author$project$Update$Types$EnteringDfu = function (a) {
	return {$: 8, a: a};
};
var $author$project$Update$Types$FindDevice = function (a) {
	return {$: 7, a: a};
};
var $author$project$Update$Types$FindingDevice = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$Types$Guarded = F2(
	function (a, b) {
		return {$: 6, a: a, b: b};
	});
var $author$project$Update$Types$Installing = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$Types$InstallingSelf = {$: 7};
var $author$project$Update$Types$LeaveFailed = function (a) {
	return {$: 1, a: a};
};
var $author$project$Update$Types$NotBack = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$Types$NothingFlashed = function (a) {
	return {$: 1, a: a};
};
var $author$project$Update$Types$ProbingConsole = function (a) {
	return {$: 10, a: a};
};
var $author$project$Update$Types$Put = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Update$Types$PutBin = F3(
	function (a, b, c) {
		return {$: 5, a: a, b: b, c: c};
	});
var $author$project$Update$Types$ReadingProject = function (a) {
	return {$: 1, a: a};
};
var $author$project$Update$Types$RestartingAfterInstall = {$: 4};
var $author$project$Update$Types$SelfAborted = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$Types$SelfNotBack = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$Types$SelfRefused = function (a) {
	return {$: 8, a: a};
};
var $author$project$Update$Types$Settling = function (a) {
	return {$: 4, a: a};
};
var $author$project$Update$Types$Unfinished = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$Types$Unsaved = function (a) {
	return {$: 0, a: a};
};
var $author$project$Update$Types$UntestedBootloader = function (a) {
	return {$: 11, a: a};
};
var $author$project$Update$Types$Verifying = {$: 5};
var $author$project$Update$Types$Write = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$Types$WriteCut = function (a) {
	return {$: 0, a: a};
};
var $author$project$Update$Types$Writing = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Update$Types$WrongDevice = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Update$Read$isOk = function (line) {
	return (line === 'OK') || A2($elm$core$String$startsWith, 'OK ', line);
};
var $author$project$Update$Read$unitOf = function (answer) {
	switch (answer.$) {
		case 0:
			var lines = answer.a;
			var end = answer.b;
			return $author$project$Update$Read$isOk(end) ? $author$project$Update$Read$readStatus(lines) : $author$project$Update$Read$readStatus(_List_Nil);
		case 1:
			return $author$project$Update$Read$readStatus(_List_Nil);
		default:
			return $author$project$Update$Read$readStatus(_List_Nil);
	}
};
var $author$project$Update$Step$afresh = F2(
	function (confirmed, answer) {
		var now = $author$project$Update$Read$unitOf(answer);
		return _Utils_update(
			now,
			{
				dy: A2(
					$elm$core$Maybe$andThen,
					function (_v0) {
						return now.dy;
					},
					confirmed.dy),
				U: function () {
					var _v1 = now.U;
					if (!_v1.$) {
						return now.U;
					} else {
						return confirmed.U;
					}
				}()
			});
	});
var $author$project$Update$Read$bank1Last = function (lines) {
	return $elm$core$List$head(
		A2(
			$elm$core$List$filterMap,
			function (line) {
				var _v0 = $elm$core$String$words(line);
				if ((((_v0.b && (_v0.a === 'bank1')) && _v0.b.b) && (_v0.b.a === 'last')) && _v0.b.b.b) {
					var _v1 = _v0.b;
					var _v2 = _v1.b;
					var word = _v2.a;
					var rest = _v2.b;
					return $elm$core$Maybe$Just(
						_Utils_Tuple2(
							word,
							A2($elm$core$String$join, ' ', rest)));
				} else {
					return $elm$core$Maybe$Nothing;
				}
			},
			lines));
};
var $author$project$Update$Step$binRemote = '/CHIMERA.BIN';
var $author$project$Update$Read$crcEq = F2(
	function (left, right) {
		var dropZeros = function (digits) {
			dropZeros:
			while (true) {
				if (A2($elm$core$String$startsWith, '0', digits) && ($elm$core$String$length(digits) > 1)) {
					var $temp$digits = A2($elm$core$String$dropLeft, 1, digits);
					digits = $temp$digits;
					continue dropZeros;
				} else {
					return digits;
				}
			}
		};
		var norm = A2(
			$elm$core$Basics$composeR,
			$elm$core$String$toLower,
			A2($elm$core$Basics$composeR, $elm$core$String$trim, dropZeros));
		return _Utils_eq(
			norm(left),
			norm(right));
	});
var $author$project$Update$Types$Installed = function (a) {
	return {$: 0, a: a};
};
var $author$project$Update$Types$NeedsInstall = function (a) {
	return {$: 1, a: a};
};
var $author$project$Update$Types$NotFinished = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$Read$lastWord = function (text) {
	return $elm$core$List$head(
		$elm$core$List$reverse(
			$elm$core$String$words(text)));
};
var $author$project$Update$Read$foreignSlot = function (line) {
	if (A2($elm$core$String$contains, 'slot foreign', line)) {
		var _v0 = $author$project$Update$Read$lastWord(line);
		_v0$2:
		while (true) {
			if (!_v0.$) {
				switch (_v0.a) {
					case 'mixer':
						return $elm$core$Maybe$Just('The unit\'s MIXER slot (0x08180000) holds other code; bank 2 not installed');
					case 'edit':
						return $elm$core$Maybe$Just('The unit\'s EDIT slot (0x081C0000) holds other code; bank 2 not installed');
					default:
						break _v0$2;
				}
			} else {
				break _v0$2;
			}
		}
		return $elm$core$Maybe$Nothing;
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Read$verdict = F2(
	function (release, answer) {
		switch (answer.$) {
			case 0:
				var lines = answer.a;
				var end = answer.b;
				if (!$author$project$Update$Read$isOk(end)) {
					return $author$project$Update$Types$NotFinished('The unit answered status with ' + end);
				} else {
					var unit = $author$project$Update$Read$readStatus(lines);
					var runs = A2(
						$elm$core$Maybe$andThen,
						A2($elm$core$Basics$composeR, $author$project$Update$Read$trimPlus, $author$project$Update$Read$lastWord),
						unit.fk);
					var hash = $author$project$Update$Read$lastWord(release.b5);
					if (_Utils_eq(hash, $elm$core$Maybe$Nothing) || (!_Utils_eq(runs, hash))) {
						return $author$project$Update$Types$NotFinished(
							'The unit says build ' + (A2($elm$core$Maybe$withDefault, '(none)', unit.fk) + (': the new firmware (' + (release.b5 + ') isn\'t the one running'))));
					} else {
						var _v1 = unit.b7;
						if (!_v1.$) {
							var bank2 = _v1.a;
							var _v2 = $author$project$Update$Read$foreignSlot('bank2 ' + bank2);
							if (!_v2.$) {
								var foreign = _v2.a;
								return $author$project$Update$Types$NotFinished(foreign);
							} else {
								return (A2($elm$core$String$startsWith, 'open ', bank2) && A2($elm$core$String$endsWith, ' seal=' + release.dx, bank2)) ? $author$project$Update$Types$Installed(unit) : $author$project$Update$Types$NeedsInstall('bank2 ' + bank2);
							}
						} else {
							return $author$project$Update$Types$NeedsInstall('no bank2 line');
						}
					}
				}
			case 1:
				return $author$project$Update$Types$NotFinished('The unit didn\'t answer status');
			default:
				return $author$project$Update$Types$NotFinished('The unit was disconnected');
		}
	});
var $author$project$Update$Step$finish = F5(
	function (unit, release, bk2, answer, fields) {
		var _v0 = A2($author$project$Update$Read$verdict, release, answer);
		switch (_v0.$) {
			case 0:
				var now = _v0.a;
				return _Utils_Tuple2(
					_Utils_update(
						fields,
						{
							b: A3($author$project$Update$Types$Done, unit, release, now)
						}),
					_List_Nil);
			case 1:
				var said = _v0.a;
				return _Utils_Tuple2(
					_Utils_update(
						fields,
						{
							b: A4(
								$author$project$Update$Types$StoppedAfter,
								unit,
								release,
								bk2,
								$author$project$Update$Types$Unfinished('The unit says ' + (said + (', not bank2 open ' + (release.b5 + (' seal=' + (release.dx + ' (a staged CHIMERA.BK2 stays on the card for the next start)')))))))
						}),
					_List_Nil);
			default:
				var why = _v0.a;
				return _Utils_Tuple2(
					_Utils_update(
						fields,
						{
							b: A4(
								$author$project$Update$Types$StoppedAfter,
								unit,
								release,
								bk2,
								$author$project$Update$Types$Unfinished(why))
						}),
					_List_Nil);
		}
	});
var $author$project$Update$Step$install = F2(
	function (unit, delay) {
		return A5($author$project$Update$Types$Ask, 7, 'bank2 install', 120000, delay, unit);
	});
var $author$project$Update$Read$later = ' (it installs at that firmware\'s next start)';
var $author$project$Update$Read$installRefusal = function (end) {
	var _v0 = $author$project$Update$Read$foreignSlot(end);
	if (!_v0.$) {
		var foreign = _v0.a;
		return foreign;
	} else {
		return A2($elm$core$String$contains, 'staged: needs firmware', end) ? _Utils_ap(
			A2($elm$core$String$dropLeft, 4, end),
			$author$project$Update$Read$later) : ('bank2 install: ' + end);
	}
};
var $author$project$Update$Types$Loaded = F2(
	function (id, gen) {
		return {aL: gen, fQ: id};
	});
var $author$project$Update$Read$loadedOf = function (lines) {
	return A2(
		$elm$core$Maybe$map,
		function (line) {
			var _v0 = $elm$core$String$words(
				A2(
					$elm$core$String$dropLeft,
					A2(
						$elm$core$Maybe$withDefault,
						0,
						$elm$core$List$head(
							$elm$core$List$reverse(
								A2($elm$core$String$indexes, '\"', line)))) + 1,
					line));
			if (((((_v0.b && _v0.b.b) && _v0.b.b.b) && (_v0.b.b.a === 'gen')) && _v0.b.b.b.b) && (!_v0.b.b.b.b.b)) {
				var id = _v0.a;
				var _v1 = _v0.b;
				var _v2 = _v1.b;
				var _v3 = _v2.b;
				var gen = _v3.a;
				return A3(
					$elm$core$Maybe$map2,
					$author$project$Update$Types$Loaded,
					$elm$core$String$toInt(id),
					$elm$core$String$toInt(gen));
			} else {
				return $elm$core$Maybe$Nothing;
			}
		},
		$elm$core$List$head(
			A2(
				$elm$core$List$filter,
				$elm$core$String$startsWith('project \"'),
				lines)));
};
var $author$project$Update$Step$probeSecs = 5;
var $author$project$Update$Step$restartedInstead = F2(
	function (unit, result) {
		if (!result.$) {
			var answer = result.a;
			var back = $author$project$Update$Read$unitOf(answer);
			return (!_Utils_eq(unit.U, $elm$core$Maybe$Nothing)) && (_Utils_eq(back.U, unit.U) && _Utils_eq(back.dT, $elm$core$Maybe$Nothing));
		} else {
			return false;
		}
	});
var $author$project$Update$Read$sealOpen = F2(
	function (release, unit) {
		var _v0 = unit.b7;
		if (!_v0.$) {
			var bank2 = _v0.a;
			return A2($elm$core$String$startsWith, 'open ', bank2) && A2($elm$core$String$endsWith, ' seal=' + release.dx, bank2);
		} else {
			return false;
		}
	});
var $author$project$Update$Step$sincePages = 64;
var $author$project$Update$Read$oldPutRefusal = F2(
	function (end, bk2Size) {
		return A2(
			$elm$core$List$member,
			end,
			_List_fromArray(
				['ERR put takes /CHIMERA/PROJECTS/P#######.A, /CHIMERA/SOUNDS/S#######.A [--over] or /CHIMERA/TAPES/<CRC>.SRC, its size and CRC-32 in hex', 'ERR put takes /CHIMERA/PROJECTS/P#######.A or /CHIMERA/SOUNDS/S#######.A [--over], its size and CRC-32 in hex'])) || (A2($elm$core$String$startsWith, 'ERR put takes', end) && (A2($elm$core$String$contains, 'BANK2.BK2', end) && (_Utils_cmp(bk2Size, 512 * 1024) > 0)));
	});
var $author$project$Update$Read$staging = F2(
	function (release, answer) {
		switch (answer.$) {
			case 0:
				var end = answer.b;
				return $author$project$Update$Read$isOk(end) ? $elm$core$Result$Ok(0) : (A2($author$project$Update$Read$oldPutRefusal, end, release.dR) ? $elm$core$Result$Ok(1) : ((A2($elm$core$String$contains, 'not a bank-2 image', end) && (release.d5 !== 2)) ? $elm$core$Result$Ok(1) : $elm$core$Result$Err('The unit refused CHIMERA.BK2: ' + end)));
			case 1:
				return $elm$core$Result$Err('The unit stopped answering while CHIMERA.BK2 was copied');
			default:
				return $elm$core$Result$Err('The unit was disconnected while CHIMERA.BK2 was copied');
		}
	});
var $author$project$Update$Bootloader$tested = _List_fromArray(
	['1.09', '1.10', '1.11']);
var $author$project$Update$Bootloader$untested = function (maybeLoader) {
	if (!maybeLoader.$) {
		if (!maybeLoader.a.$) {
			var version = maybeLoader.a.a;
			return A2($elm$core$List$member, version, $author$project$Update$Bootloader$tested) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(
				$author$project$Update$Bootloader$Named(version));
		} else {
			var _v1 = maybeLoader.a;
			return $elm$core$Maybe$Just($author$project$Update$Bootloader$Unread);
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Update$Read$verdictWhy = function (outcome) {
	switch (outcome.$) {
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			var why = outcome.a;
			return $elm$core$Maybe$Just(why);
		default:
			var why = outcome.a;
			return $elm$core$Maybe$Just(why);
	}
};
var $author$project$Update$Step$runningOn = F5(
	function (incoming, unit, release, run, fields) {
		var to = F2(
			function (next, reqs) {
				return _Utils_Tuple2(
					_Utils_update(
						fields,
						{
							b: A3($author$project$Update$Types$Running, unit, release, next)
						}),
					reqs);
			});
		var ignore = _Utils_Tuple2(fields, _List_Nil);
		var both = release.dR + release.fh;
		var copyFirst = function (now) {
			var copy = F2(
				function (next, reqs) {
					return _Utils_Tuple2(
						_Utils_update(
							fields,
							{
								b: A3($author$project$Update$Types$Running, now, release, next)
							}),
						reqs);
				});
			var _v100 = _Utils_Tuple2(
				now.dy,
				A2($author$project$Update$Read$sealOpen, release, now));
			if (!_v100.a.$) {
				if (_v100.b) {
					return A2(
						copy,
						$author$project$Update$Types$Pre(
							$author$project$Update$Types$CopyingBin(
								{au: release.dR, am: both})),
						_List_fromArray(
							[
								A3($author$project$Update$Types$PutBin, release, $author$project$Update$Step$binRemote, now.U)
							]));
				} else {
					return A2(
						copy,
						$author$project$Update$Types$Pre(
							$author$project$Update$Types$Copying(
								{au: 0, am: both})),
						_List_fromArray(
							[
								A2($author$project$Update$Types$Put, release, now.U)
							]));
				}
			} else {
				var _v101 = _v100.a;
				return A2(
					copy,
					$author$project$Update$Types$Pre(
						$author$project$Update$Types$Copying(
							{au: 0, am: release.dR})),
					_List_fromArray(
						[
							A2($author$project$Update$Types$Put, release, now.U)
						]));
			}
		};
		var before = function (failure) {
			return _Utils_Tuple2(
				_Utils_update(
					fields,
					{
						b: A3($author$project$Update$Types$StoppedBefore, unit, release, failure)
					}),
				_List_Nil);
		};
		var device = F2(
			function (at, picked) {
				switch (picked.$) {
					case 0:
						return A2(
							to,
							A2(
								$author$project$Update$Types$Writing,
								at,
								{au: 0, am: 1}),
							_List_fromArray(
								[
									$author$project$Update$Types$Write(release)
								]));
					case 1:
						return A2(
							to,
							$author$project$Update$Types$Pre(
								$author$project$Update$Types$PickingDevice(at)),
							_List_Nil);
					case 2:
						return before(
							$author$project$Update$Types$PickCancelled(at));
					case 3:
						var why = picked.a;
						return before(
							A2($author$project$Update$Types$WrongDevice, at, why));
					default:
						return before(
							$author$project$Update$Types$CantOpen(at));
				}
			});
		var after = F2(
			function (bk2, failure) {
				return _Utils_Tuple2(
					_Utils_update(
						fields,
						{
							b: A4($author$project$Update$Types$StoppedAfter, unit, release, bk2, failure)
						}),
					_List_Nil);
			});
		switch (run.$) {
			case 0:
				switch (run.a.$) {
					case 0:
						var _v1 = run.a;
						var _v2 = A2($author$project$Update$Step$answerFor, 0, incoming);
						if (!_v2.$) {
							switch (_v2.a.$) {
								case 2:
									var _v3 = _v2.a;
									return before(
										$author$project$Update$Types$NothingFlashed('The unit isn\'t connected'));
								case 0:
									var answer = _v2.a;
									var end = answer.b;
									var _v4 = _Utils_Tuple2(
										$author$project$Update$Read$isOk(end),
										A2($author$project$Update$Read$otherUnit, unit, answer));
									if (!_v4.a) {
										return before(
											$author$project$Update$Types$NothingFlashed('The unit answered status with ' + end));
									} else {
										if (!_v4.b.$) {
											var other = _v4.b.a;
											return before(
												$author$project$Update$Types$OtherUnitBefore(other));
										} else {
											var _v5 = _v4.b;
											var now = A2($author$project$Update$Step$afresh, unit, answer);
											var _v6 = $author$project$Update$Bootloader$untested(now.dT);
											if (!_v6.$) {
												var loader = _v6.a;
												return _Utils_Tuple2(
													_Utils_update(
														fields,
														{
															b: A3(
																$author$project$Update$Types$StoppedBefore,
																now,
																release,
																$author$project$Update$Types$UntestedBootloader(loader))
														}),
													_List_Nil);
											} else {
												return now.er ? _Utils_Tuple2(
													_Utils_update(
														fields,
														{
															b: A3(
																$author$project$Update$Types$Running,
																now,
																release,
																$author$project$Update$Types$Pre(
																	$author$project$Update$Types$ReadingProject(1)))
														}),
													_List_fromArray(
														[
															A5($author$project$Update$Types$Ask, 1, 'ed since 0', 2000, 0, now.U)
														])) : copyFirst(now);
											}
										}
									}
								default:
									var _v7 = _v2.a;
									return copyFirst(unit);
							}
						} else {
							return ignore;
						}
					case 1:
						var page = run.a.a;
						var _v8 = A2($author$project$Update$Step$answerFor, 1, incoming);
						if (!_v8.$) {
							switch (_v8.a.$) {
								case 0:
									var _v9 = _v8.a;
									var lines = _v9.a;
									var end = _v9.b;
									var _v10 = _Utils_Tuple2(
										$author$project$Update$Read$loadedOf(lines),
										$elm$core$String$words(end));
									if (!_v10.a.$) {
										var loaded = _v10.a.a;
										return before(
											$author$project$Update$Types$Unsaved(loaded));
									} else {
										if (((((_v10.b.b && (_v10.b.a === 'OK')) && _v10.b.b.b) && _v10.b.b.b.b) && (_v10.b.b.b.a === 'more')) && (!_v10.b.b.b.b.b)) {
											var _v11 = _v10.a;
											var _v12 = _v10.b;
											var _v13 = _v12.b;
											var next = _v13.a;
											var _v14 = _v13.b;
											var _v15 = $elm$core$String$toInt(next);
											if (!_v15.$) {
												var from = _v15.a;
												return (_Utils_cmp(page, $author$project$Update$Step$sincePages) < 0) ? A2(
													to,
													$author$project$Update$Types$Pre(
														$author$project$Update$Types$ReadingProject(page + 1)),
													_List_fromArray(
														[
															A5(
															$author$project$Update$Types$Ask,
															1,
															'ed since ' + $elm$core$String$fromInt(from),
															2000,
															0,
															unit.U)
														])) : before(
													$author$project$Update$Types$Unsaved($elm$core$Maybe$Nothing));
											} else {
												return before(
													$author$project$Update$Types$Unsaved($elm$core$Maybe$Nothing));
											}
										} else {
											var _v16 = _v10.a;
											return before(
												$author$project$Update$Types$Unsaved($elm$core$Maybe$Nothing));
										}
									}
								case 1:
									var _v17 = _v8.a;
									return before(
										$author$project$Update$Types$Unsaved($elm$core$Maybe$Nothing));
								default:
									var _v18 = _v8.a;
									return before(
										$author$project$Update$Types$NothingFlashed('The unit isn\'t connected'));
							}
						} else {
							return ignore;
						}
					case 2:
						var asNew = run.a.a;
						var _v19 = A2($author$project$Update$Step$answerFor, 2, incoming);
						if (!_v19.$) {
							switch (_v19.a.$) {
								case 0:
									var _v20 = _v19.a;
									var end = _v20.b;
									return $author$project$Update$Read$isOk(end) ? A2(
										to,
										$author$project$Update$Types$Pre(
											$author$project$Update$Types$Settling(0)),
										_List_fromArray(
											[
												A3($author$project$Update$Step$status, unit.U, 0, 500)
											])) : (((!asNew) && A2($elm$core$String$contains, 'no file of its own', end)) ? A2(
										to,
										$author$project$Update$Types$Pre(
											$author$project$Update$Types$Saving(true)),
										_List_fromArray(
											[
												A5($author$project$Update$Types$Ask, 2, 'ed project saveas BEFORE_UPDATE', 15000, 0, unit.U)
											])) : before(
										$author$project$Update$Types$NothingFlashed('The project couldn\'t be saved: ' + end)));
								case 1:
									var _v21 = _v19.a;
									return before(
										$author$project$Update$Types$NothingFlashed('The unit didn\'t answer the save'));
								default:
									var _v22 = _v19.a;
									return before(
										$author$project$Update$Types$NothingFlashed('The unit was disconnected during the save'));
							}
						} else {
							return ignore;
						}
					case 3:
						var _v23 = run.a;
						var _v24 = A2($author$project$Update$Step$answerFor, 2, incoming);
						if (!_v24.$) {
							switch (_v24.a.$) {
								case 0:
									var _v25 = _v24.a;
									var end = _v25.b;
									return $author$project$Update$Read$isOk(end) ? A2(
										to,
										$author$project$Update$Types$Pre(
											$author$project$Update$Types$Settling(0)),
										_List_fromArray(
											[
												A3($author$project$Update$Step$status, unit.U, 0, 500)
											])) : before(
										$author$project$Update$Types$NothingFlashed('The changes couldn\'t be discarded: ' + end));
								case 1:
									var _v26 = _v24.a;
									return before(
										$author$project$Update$Types$NothingFlashed('The unit didn\'t answer the reload'));
								default:
									var _v27 = _v24.a;
									return before(
										$author$project$Update$Types$NothingFlashed('The unit was disconnected during the reload'));
							}
						} else {
							return ignore;
						}
					case 4:
						var polls = run.a.a;
						var _v28 = A2($author$project$Update$Step$answerFor, 0, incoming);
						if (!_v28.$) {
							switch (_v28.a.$) {
								case 0:
									var answer = _v28.a;
									var end = answer.b;
									var _v29 = A2($author$project$Update$Read$otherUnit, unit, answer);
									if (!_v29.$) {
										var other = _v29.a;
										return before(
											$author$project$Update$Types$OtherUnitBefore(other));
									} else {
										return (!$author$project$Update$Read$unitOf(answer).er) ? copyFirst(
											$author$project$Update$Read$isOk(end) ? A2($author$project$Update$Step$afresh, unit, answer) : unit) : ((polls < 20) ? A2(
											to,
											$author$project$Update$Types$Pre(
												$author$project$Update$Types$Settling(polls + 1)),
											_List_fromArray(
												[
													A3($author$project$Update$Step$status, unit.U, 0, 500)
												])) : before(
											$author$project$Update$Types$Unsaved($elm$core$Maybe$Nothing)));
									}
								case 1:
									var _v30 = _v28.a;
									return (polls < 20) ? A2(
										to,
										$author$project$Update$Types$Pre(
											$author$project$Update$Types$Settling(polls + 1)),
										_List_fromArray(
											[
												A3($author$project$Update$Step$status, unit.U, 0, 500)
											])) : before(
										$author$project$Update$Types$NothingFlashed('The unit stopped answering after the save'));
								default:
									var _v31 = _v28.a;
									return before(
										$author$project$Update$Types$NothingFlashed('The unit was disconnected after the save'));
							}
						} else {
							return ignore;
						}
					case 5:
						var _v32 = _Utils_Tuple2(
							incoming.a$,
							A2($author$project$Update$Step$answerFor, 3, incoming));
						if (!_v32.a.$) {
							var progress = _v32.a.a;
							return A2(
								to,
								$author$project$Update$Types$Pre(
									$author$project$Update$Types$Copying(
										_Utils_update(
											progress,
											{
												am: A2(
													$elm$core$Maybe$withDefault,
													progress.am,
													A2(
														$elm$core$Maybe$map,
														function (_v33) {
															return both;
														},
														unit.dy))
											}))),
								_List_Nil);
						} else {
							if (!_v32.b.$) {
								var _v34 = _v32.a;
								var answer = _v32.b.a;
								var _v35 = _Utils_Tuple2(
									A2($author$project$Update$Read$staging, release, answer),
									unit.dy);
								if (!_v35.a.$) {
									if ((!_v35.a.a) && (!_v35.b.$)) {
										var _v36 = _v35.a.a;
										return A2(
											to,
											$author$project$Update$Types$Pre(
												$author$project$Update$Types$CopyingBin(
													{au: release.dR, am: both})),
											_List_fromArray(
												[
													A3($author$project$Update$Types$PutBin, release, $author$project$Update$Step$binRemote, unit.U)
												]));
									} else {
										var bk2 = _v35.a.a;
										return _Utils_Tuple2(
											_Utils_update(
												fields,
												{
													b: A3(
														$author$project$Update$Types$Running,
														_Utils_update(
															unit,
															{dy: $elm$core$Maybe$Nothing}),
														release,
														$author$project$Update$Types$Pre(
															$author$project$Update$Types$EnteringDfu(bk2)))
												}),
											_List_fromArray(
												[
													$author$project$Update$Types$Dfu(unit.U)
												]));
									}
								} else {
									var why = _v35.a.a;
									return before(
										$author$project$Update$Types$NothingFlashed(why));
								}
							} else {
								var _v37 = _v32.a;
								var _v38 = _v32.b;
								return ignore;
							}
						}
					case 6:
						var _v39 = _Utils_Tuple2(
							incoming.a$,
							A2($author$project$Update$Step$answerFor, 4, incoming));
						if (!_v39.a.$) {
							var progress = _v39.a.a;
							return A2(
								to,
								$author$project$Update$Types$Pre(
									$author$project$Update$Types$CopyingBin(
										{au: release.dR + progress.au, am: both})),
								_List_Nil);
						} else {
							if (!_v39.b.$) {
								switch (_v39.b.a.$) {
									case 0:
										var _v40 = _v39.a;
										var _v41 = _v39.b.a;
										var end = _v41.b;
										return $author$project$Update$Read$isOk(end) ? A2(
											to,
											$author$project$Update$Types$Pre($author$project$Update$Types$InstallingSelf),
											_List_fromArray(
												[
													A5(
													$author$project$Update$Types$Ask,
													5,
													'bank1 install ' + ($elm$core$String$fromInt(release.fh) + (' ' + release.ff)),
													120000,
													0,
													unit.U)
												])) : before(
											$author$project$Update$Types$NothingFlashed('The unit refused CHIMERA.BIN: ' + end));
									case 1:
										var _v42 = _v39.a;
										var _v43 = _v39.b.a;
										return before(
											$author$project$Update$Types$NothingFlashed('The unit stopped answering while CHIMERA.BIN was copied'));
									default:
										var _v44 = _v39.a;
										var _v45 = _v39.b.a;
										return before(
											$author$project$Update$Types$NothingFlashed('The unit was disconnected while CHIMERA.BIN was copied'));
								}
							} else {
								var _v46 = _v39.a;
								var _v47 = _v39.b;
								return ignore;
							}
						}
					case 7:
						var _v48 = run.a;
						var _v49 = _Utils_Tuple2(
							incoming.b4,
							A2($author$project$Update$Step$answerFor, 5, incoming));
						_v49$0:
						while (true) {
							if (!_v49.b.$) {
								switch (_v49.b.a.$) {
									case 0:
										if ((!_v49.a.$) && (_v49.a.a === 5)) {
											break _v49$0;
										} else {
											var _v51 = _v49.b.a;
											var end = _v51.b;
											return A2($elm$core$String$startsWith, 'OK bank1 verified ', end) ? A2(
												to,
												A2($author$project$Update$Types$Post, 0, $author$project$Update$Types$RestartingSelf),
												_List_fromArray(
													[
														A3($author$project$Update$Types$Back, 180, true, unit.U)
													])) : ((end === 'OK already installed') ? A2(
												to,
												A2($author$project$Update$Types$Post, 0, $author$project$Update$Types$Verifying),
												_List_fromArray(
													[
														A3($author$project$Update$Step$status, unit.U, 8, 0)
													])) : ($author$project$Update$Read$isOk(end) ? A2(
												to,
												A2($author$project$Update$Types$Post, 0, $author$project$Update$Types$RestartingSelf),
												_List_fromArray(
													[
														A3($author$project$Update$Types$Back, 180, true, unit.U)
													])) : before(
												$author$project$Update$Types$SelfRefused(end))));
										}
									case 2:
										if ((!_v49.a.$) && (_v49.a.a === 5)) {
											break _v49$0;
										} else {
											var _v52 = _v49.b.a;
											return A2(
												to,
												A2($author$project$Update$Types$Post, 0, $author$project$Update$Types$RestartingSelf),
												_List_fromArray(
													[
														A3($author$project$Update$Types$Back, 180, true, unit.U)
													]));
										}
									default:
										if ((!_v49.a.$) && (_v49.a.a === 5)) {
											break _v49$0;
										} else {
											var _v53 = _v49.b.a;
											return A2(
												to,
												A2($author$project$Update$Types$Post, 0, $author$project$Update$Types$RestartingSelf),
												_List_fromArray(
													[
														A3($author$project$Update$Types$Back, 180, true, unit.U)
													]));
										}
								}
							} else {
								if ((!_v49.a.$) && (_v49.a.a === 5)) {
									break _v49$0;
								} else {
									var _v54 = _v49.b;
									return ignore;
								}
							}
						}
						var _v50 = _v49.a.a;
						return before(
							$author$project$Update$Types$NothingFlashed('The unit was disconnected before the install was sent'));
					case 8:
						var bk2 = run.a.a;
						var _v62 = _Utils_Tuple2(
							incoming.b4,
							A2($author$project$Update$Step$answerFor, 6, incoming));
						_v62$0:
						while (true) {
							if (!_v62.b.$) {
								switch (_v62.b.a.$) {
									case 0:
										if ((!_v62.a.$) && (_v62.a.a === 6)) {
											break _v62$0;
										} else {
											var _v64 = _v62.b.a;
											var end = _v64.b;
											return $author$project$Update$Read$isOk(end) ? A2(
												to,
												$author$project$Update$Types$Pre(
													$author$project$Update$Types$FindingDevice(bk2)),
												_List_fromArray(
													[
														$author$project$Update$Types$FindDevice(10)
													])) : before(
												$author$project$Update$Types$NothingFlashed('The unit refused update mode: ' + end));
										}
									case 2:
										if ((!_v62.a.$) && (_v62.a.a === 6)) {
											break _v62$0;
										} else {
											var _v65 = _v62.b.a;
											return A2(
												to,
												$author$project$Update$Types$Pre(
													$author$project$Update$Types$FindingDevice(bk2)),
												_List_fromArray(
													[
														$author$project$Update$Types$FindDevice(10)
													]));
										}
									default:
										if ((!_v62.a.$) && (_v62.a.a === 6)) {
											break _v62$0;
										} else {
											var _v66 = _v62.b.a;
											return before(
												$author$project$Update$Types$DfuSilent(bk2));
										}
								}
							} else {
								if ((!_v62.a.$) && (_v62.a.a === 6)) {
									break _v62$0;
								} else {
									var _v67 = _v62.b;
									return ignore;
								}
							}
						}
						var _v63 = _v62.a.a;
						return before(
							$author$project$Update$Types$NothingFlashed('The unit was disconnected before the request for update mode was sent'));
					case 9:
						var bk2 = run.a.a;
						var _v68 = _Utils_Tuple3(incoming.bx, unit.U, unit.dT);
						if (!_v68.a.$) {
							if (((_v68.a.a.$ === 1) && (!_v68.b.$)) && (_v68.c.$ === 1)) {
								var _v69 = _v68.a.a;
								var _v70 = _v68.c;
								return A2(
									to,
									$author$project$Update$Types$Pre(
										$author$project$Update$Types$ProbingConsole(bk2)),
									_List_fromArray(
										[
											A3($author$project$Update$Types$Back, $author$project$Update$Step$probeSecs, false, unit.U)
										]));
							} else {
								var picked = _v68.a.a;
								return A2(
									device,
									{b9: bk2, ck: 0},
									picked);
							}
						} else {
							var _v71 = _v68.a;
							return ignore;
						}
					case 10:
						var bk2 = run.a.a;
						var _v72 = incoming.as;
						if (!_v72.$) {
							var result = _v72.a;
							return A2($author$project$Update$Step$restartedInstead, unit, result) ? A2(
								to,
								$author$project$Update$Types$Pre(
									$author$project$Update$Types$EnterByHand(bk2)),
								_List_Nil) : A2(
								to,
								$author$project$Update$Types$Pre(
									$author$project$Update$Types$PickingDevice(
										{b9: bk2, ck: 0})),
								_List_Nil);
						} else {
							return ignore;
						}
					case 11:
						return ignore;
					default:
						var at = run.a.a;
						return A2(
							$elm$core$Maybe$withDefault,
							ignore,
							A2(
								$elm$core$Maybe$map,
								device(at),
								incoming.bx));
				}
			case 1:
				var at = run.a;
				var cut = F2(
					function (started, why) {
						return (started || (at.ck === 1)) ? A2(
							after,
							at.b9,
							$author$project$Update$Types$WriteCut(why)) : before(
							A2($author$project$Update$Types$Guarded, at, why));
					});
				var _v73 = _Utils_Tuple2(incoming.cN, incoming.cM);
				if (!_v73.a.$) {
					var progress = _v73.a.a;
					return A2(
						to,
						A2($author$project$Update$Types$Writing, at, progress),
						_List_Nil);
				} else {
					if (!_v73.b.$) {
						var _v74 = _v73.a;
						var outcome = _v73.b.a;
						switch (outcome.$) {
							case 0:
								return A2(
									to,
									A2($author$project$Update$Types$Post, at.b9, $author$project$Update$Types$Restarting),
									_List_fromArray(
										[
											A3($author$project$Update$Types$Back, 120, false, unit.U)
										]));
							case 1:
								return before(
									$author$project$Update$Types$CantOpen(at));
							case 4:
								var why = outcome.a;
								return before(
									A2($author$project$Update$Types$Guarded, at, why));
							case 2:
								var started = outcome.a;
								var why = outcome.b;
								return A2(cut, started, why);
							case 3:
								var started = outcome.a;
								var why = outcome.b;
								return A2(cut, started, why);
							default:
								var why = outcome.a;
								return A2(
									after,
									at.b9,
									$author$project$Update$Types$LeaveFailed(why));
						}
					} else {
						var _v76 = _v73.a;
						var _v77 = _v73.b;
						return ignore;
					}
				}
			default:
				switch (run.b.$) {
					case 1:
						var bk2 = run.a;
						var _v55 = run.b;
						var _v56 = incoming.as;
						if (!_v56.$) {
							if (_v56.a.$ === 1) {
								var cause = _v56.a.a;
								return A2(
									after,
									bk2,
									$author$project$Update$Types$SelfNotBack(cause));
							} else {
								if (!_v56.a.a.$) {
									var answer = _v56.a.a;
									var lines = answer.a;
									var _v57 = $author$project$Update$Read$bank1Last(lines);
									if (!_v57.$) {
										switch (_v57.a.a) {
											case 'aborted':
												var _v58 = _v57.a;
												var why = _v58.b;
												return before(
													$author$project$Update$Types$SelfAborted(why));
											case 'ok':
												var _v59 = _v57.a;
												var crc = _v59.b;
												if (A2($author$project$Update$Read$crcEq, crc, release.ff)) {
													var _v60 = A2($author$project$Update$Read$verdict, release, answer);
													switch (_v60.$) {
														case 0:
															var now = _v60.a;
															return _Utils_Tuple2(
																_Utils_update(
																	fields,
																	{
																		b: A3($author$project$Update$Types$Done, unit, release, now)
																	}),
																_List_Nil);
														case 1:
															return A2(
																to,
																A2(
																	$author$project$Update$Types$Post,
																	bk2,
																	$author$project$Update$Types$Installing(1)),
																_List_fromArray(
																	[
																		A2($author$project$Update$Step$install, unit.U, 0)
																	]));
														default:
															var why = _v60.a;
															return A2(
																after,
																bk2,
																$author$project$Update$Types$Unfinished(why));
													}
												} else {
													return A2(
														after,
														bk2,
														$author$project$Update$Types$Unfinished('The unit says bank1 last ok ' + (crc + (', not this release\'s CHIMERA.BIN (' + (release.ff + ')')))));
												}
											default:
												var _v61 = _v57.a;
												var word = _v61.a;
												var rest = _v61.b;
												return A2(
													after,
													bk2,
													$author$project$Update$Types$Unfinished('The unit says bank1 last ' + (word + (' ' + rest))));
										}
									} else {
										return A2(
											after,
											bk2,
											$author$project$Update$Types$Unfinished('The unit\'s status has no bank1 line'));
									}
								} else {
									var answer = _v56.a.a;
									return A2(
										after,
										bk2,
										$author$project$Update$Types$Unfinished(
											A2(
												$elm$core$Maybe$withDefault,
												'no status',
												$author$project$Update$Read$verdictWhy(
													A2($author$project$Update$Read$verdict, release, answer)))));
								}
							}
						} else {
							return ignore;
						}
					case 0:
						var bk2 = run.a;
						var _v78 = run.b;
						var _v79 = incoming.as;
						if (!_v79.$) {
							if (_v79.a.$ === 1) {
								var cause = _v79.a.a;
								return A2(
									after,
									bk2,
									$author$project$Update$Types$NotBack(cause));
							} else {
								var answer = _v79.a.a;
								var _v80 = A2($author$project$Update$Read$verdict, release, answer);
								switch (_v80.$) {
									case 0:
										var now = _v80.a;
										return _Utils_Tuple2(
											_Utils_update(
												fields,
												{
													b: A3($author$project$Update$Types$Done, unit, release, now)
												}),
											_List_Nil);
									case 1:
										if (!bk2) {
											return A2(
												to,
												A2(
													$author$project$Update$Types$Post,
													bk2,
													$author$project$Update$Types$Installing(1)),
												_List_fromArray(
													[
														A2($author$project$Update$Step$install, unit.U, 0)
													]));
										} else {
											return A2(
												to,
												A2(
													$author$project$Update$Types$Post,
													bk2,
													$author$project$Update$Types$CopyingLate(
														{au: 0, am: release.dR})),
												_List_fromArray(
													[
														A2($author$project$Update$Types$Put, release, unit.U)
													]));
										}
									default:
										var why = _v80.a;
										return A2(
											after,
											bk2,
											$author$project$Update$Types$Unfinished(why));
								}
							}
						} else {
							return ignore;
						}
					case 2:
						var bk2 = run.a;
						var _v82 = _Utils_Tuple2(
							incoming.a$,
							A2($author$project$Update$Step$answerFor, 3, incoming));
						if (!_v82.a.$) {
							var progress = _v82.a.a;
							return A2(
								to,
								A2(
									$author$project$Update$Types$Post,
									bk2,
									$author$project$Update$Types$CopyingLate(progress)),
								_List_Nil);
						} else {
							if (!_v82.b.$) {
								switch (_v82.b.a.$) {
									case 0:
										var _v83 = _v82.a;
										var _v84 = _v82.b.a;
										var end = _v84.b;
										return A2($elm$core$String$startsWith, 'OK staged:', end) ? A2(
											after,
											bk2,
											$author$project$Update$Types$Unfinished(
												_Utils_ap(
													A2($elm$core$String$dropLeft, 3, end),
													$author$project$Update$Read$later))) : ($author$project$Update$Read$isOk(end) ? A2(
											to,
											A2(
												$author$project$Update$Types$Post,
												bk2,
												$author$project$Update$Types$Installing(1)),
											_List_fromArray(
												[
													A2($author$project$Update$Step$install, unit.U, 0)
												])) : A2(
											after,
											bk2,
											$author$project$Update$Types$Unfinished('Copying CHIMERA.BK2 after the flash: ' + end)));
									case 1:
										var _v85 = _v82.a;
										var _v86 = _v82.b.a;
										return A2(
											after,
											bk2,
											$author$project$Update$Types$Unfinished('The unit stopped answering while CHIMERA.BK2 was copied'));
									default:
										var _v87 = _v82.a;
										var _v88 = _v82.b.a;
										return A2(
											after,
											bk2,
											$author$project$Update$Types$Unfinished('The unit was disconnected while CHIMERA.BK2 was copied'));
								}
							} else {
								var _v89 = _v82.a;
								var _v90 = _v82.b;
								return ignore;
							}
						}
					case 3:
						var bk2 = run.a;
						var tries = run.b.a;
						var _v91 = A2($author$project$Update$Step$answerFor, 7, incoming);
						if (!_v91.$) {
							switch (_v91.a.$) {
								case 0:
									var _v92 = _v91.a;
									var end = _v92.b;
									return A2($elm$core$String$startsWith, 'OK bank2 open ', end) ? A2(
										to,
										A2($author$project$Update$Types$Post, bk2, $author$project$Update$Types$RestartingAfterInstall),
										_List_fromArray(
											[
												A3($author$project$Update$Types$Back, 60, true, unit.U)
											])) : ($author$project$Update$Read$isOk(end) ? A2(
										to,
										A2($author$project$Update$Types$Post, bk2, $author$project$Update$Types$Verifying),
										_List_fromArray(
											[
												A3($author$project$Update$Step$status, unit.U, 8, 0)
											])) : (((end === 'ERR bank2: busy') && (tries < 5)) ? A2(
										to,
										A2(
											$author$project$Update$Types$Post,
											bk2,
											$author$project$Update$Types$Installing(tries + 1)),
										_List_fromArray(
											[
												A2($author$project$Update$Step$install, unit.U, 200)
											])) : A2(
										after,
										bk2,
										$author$project$Update$Types$Unfinished(
											$author$project$Update$Read$installRefusal(end)))));
								case 2:
									var _v93 = _v91.a;
									return A2(
										to,
										A2($author$project$Update$Types$Post, bk2, $author$project$Update$Types$RestartingAfterInstall),
										_List_fromArray(
											[
												A3($author$project$Update$Types$Back, 60, true, unit.U)
											]));
								default:
									var _v94 = _v91.a;
									return A2(
										after,
										bk2,
										$author$project$Update$Types$Unfinished('The unit didn\'t answer bank2 install'));
							}
						} else {
							return ignore;
						}
					case 4:
						var bk2 = run.a;
						var _v95 = run.b;
						var _v96 = incoming.as;
						if (!_v96.$) {
							if (_v96.a.$ === 1) {
								var cause = _v96.a.a;
								return A2(
									after,
									bk2,
									$author$project$Update$Types$NotBack(cause));
							} else {
								var answer = _v96.a.a;
								return A5($author$project$Update$Step$finish, unit, release, bk2, answer, fields);
							}
						} else {
							return ignore;
						}
					default:
						var bk2 = run.a;
						var _v97 = run.b;
						var _v98 = A2($author$project$Update$Step$answerFor, 8, incoming);
						if (!_v98.$) {
							var answer = _v98.a;
							return A5($author$project$Update$Step$finish, unit, release, bk2, answer, fields);
						} else {
							return ignore;
						}
				}
		}
	});
var $author$project$Update$Step$running = F5(
	function (incoming, unit, release, run, fields) {
		var answered = function () {
			var _v4 = _Utils_Tuple2(
				incoming.as,
				A2($author$project$Update$Step$answerFor, 8, incoming));
			if (!_v4.a.$) {
				if (!_v4.a.a.$) {
					var answer = _v4.a.a.a;
					return $elm$core$Maybe$Just(answer);
				} else {
					var verified = _v4.b;
					return verified;
				}
			} else {
				var _v5 = _v4.a;
				var verified = _v4.b;
				return verified;
			}
		}();
		var after = function () {
			switch (run.$) {
				case 2:
					var bk2 = run.a;
					return $elm$core$Maybe$Just(bk2);
				case 0:
					return $elm$core$Maybe$Nothing;
				default:
					return $elm$core$Maybe$Nothing;
			}
		}();
		var _v0 = _Utils_Tuple2(
			after,
			A2(
				$elm$core$Maybe$andThen,
				$author$project$Update$Read$otherUnit(unit),
				answered));
		if (!_v0.a.$) {
			if (!_v0.b.$) {
				var bk2 = _v0.a.a;
				var id = _v0.b.a;
				return _Utils_Tuple2(
					_Utils_update(
						fields,
						{
							b: A4(
								$author$project$Update$Types$StoppedAfter,
								unit,
								release,
								bk2,
								$author$project$Update$Types$OtherUnit(id))
						}),
					_List_Nil);
			} else {
				var _v1 = _v0.b;
				return A5($author$project$Update$Step$runningOn, incoming, unit, release, run, fields);
			}
		} else {
			var _v2 = _v0.a;
			return A5($author$project$Update$Step$runningOn, incoming, unit, release, run, fields);
		}
	});
var $author$project$Update$Step$step = F2(
	function (event, model) {
		var fields = model;
		var to = function (stage) {
			return _Utils_Tuple2(
				_Utils_update(
					fields,
					{b: stage}),
				_List_Nil);
		};
		var incoming = $author$project$Update$Step$classify(event);
		var ignore = _Utils_Tuple2(model, _List_Nil);
		var _v0 = fields.b;
		switch (_v0.$) {
			case 0:
				var _v1 = incoming.b8;
				if (!_v1.$) {
					var begun = _v1.a;
					var opened = _Utils_update(
						fields,
						{e4: begun.e4, e7: begun.e7});
					var _v2 = _Utils_Tuple2(fields.eq, begun.gd);
					if (_v2.a === 1) {
						var _v3 = _v2.a;
						return _Utils_Tuple2(
							_Utils_update(
								opened,
								{
									b: A2(
										$author$project$Update$Types$Reading,
										$elm$core$Maybe$Just(
											$author$project$Update$Read$readStatus(_List_Nil)),
										$author$project$Update$Types$Fetching)
								}),
							_List_fromArray(
								[$author$project$Update$Types$FetchLatest]));
					} else {
						if (_v2.b) {
							var _v4 = _v2.a;
							return _Utils_Tuple2(
								_Utils_update(
									opened,
									{
										b: A2($author$project$Update$Types$Reading, $elm$core$Maybe$Nothing, $author$project$Update$Types$Fetching)
									}),
								_List_fromArray(
									[
										A3($author$project$Update$Step$status, $elm$core$Maybe$Nothing, 0, 0),
										$author$project$Update$Types$FetchLatest
									]));
						} else {
							var _v5 = _v2.a;
							return _Utils_Tuple2(
								_Utils_update(
									opened,
									{b: $author$project$Update$Types$NoLink}),
								_List_Nil);
						}
					}
				} else {
					return ignore;
				}
			case 1:
				var unit = _v0.a;
				var rel = _v0.b;
				var _v6 = _Utils_Tuple2(
					A2($author$project$Update$Step$answerFor, 0, incoming),
					incoming.bS);
				if (!_v6.a.$) {
					var answer = _v6.a.a;
					return A3(
						$author$project$Update$Step$reading,
						$elm$core$Maybe$Just(
							$author$project$Update$Read$unitOf(answer)),
						rel,
						fields);
				} else {
					if (!_v6.b.$) {
						var _v7 = _v6.a;
						var release = _v6.b.a;
						return A3(
							$author$project$Update$Step$reading,
							unit,
							$author$project$Update$Step$releaseState(release),
							fields);
					} else {
						var _v8 = _v6.a;
						var _v9 = _v6.b;
						return ignore;
					}
				}
			case 3:
				var unit = _v0.a;
				var prev = _v0.b;
				var _v10 = _Utils_Tuple2(incoming.bS, incoming.ce);
				if (!_v10.a.$) {
					var release = _v10.a.a;
					return to(
						A2(
							$author$project$Update$Types$Ready,
							unit,
							$author$project$Update$Step$releaseState(release)));
				} else {
					if (_v10.b) {
						var _v11 = _v10.a;
						return to(
							A2($author$project$Update$Types$Ready, unit, prev));
					} else {
						var _v12 = _v10.a;
						return ignore;
					}
				}
			case 5:
				var unit = _v0.a;
				var release = _v0.b;
				var run = _v0.c;
				var _v13 = incoming.br;
				if (!_v13.$) {
					var why = _v13.a;
					switch (run.$) {
						case 0:
							if (run.a.$ === 7) {
								var _v15 = run.a;
								return _Utils_Tuple2(
									_Utils_update(
										fields,
										{
											b: A3(
												$author$project$Update$Types$Running,
												unit,
												release,
												A2($author$project$Update$Types$Post, 0, $author$project$Update$Types$RestartingSelf))
										}),
									_List_fromArray(
										[
											A3($author$project$Update$Types$Back, 180, true, unit.U)
										]));
							} else {
								return to(
									A3(
										$author$project$Update$Types$StoppedBefore,
										unit,
										release,
										$author$project$Update$Types$GarbledBefore(why)));
							}
						case 1:
							var at = run.a;
							return to(
								A4(
									$author$project$Update$Types$StoppedAfter,
									unit,
									release,
									at.b9,
									$author$project$Update$Types$GarbledAfter(why)));
						default:
							var bk2 = run.a;
							return to(
								A4(
									$author$project$Update$Types$StoppedAfter,
									unit,
									release,
									bk2,
									$author$project$Update$Types$GarbledAfter(why)));
					}
				} else {
					var _v16 = incoming.cu;
					if (!_v16.$) {
						var maybeId = _v16.a;
						var id = A2($elm$core$Maybe$withDefault, 'unknown', maybeId);
						switch (run.$) {
							case 0:
								return to(
									A3(
										$author$project$Update$Types$StoppedBefore,
										unit,
										release,
										$author$project$Update$Types$OtherUnitBefore(id)));
							case 1:
								var at = run.a;
								return to(
									A4(
										$author$project$Update$Types$StoppedAfter,
										unit,
										release,
										at.b9,
										$author$project$Update$Types$OtherUnit(id)));
							default:
								var bk2 = run.a;
								return to(
									A4(
										$author$project$Update$Types$StoppedAfter,
										unit,
										release,
										bk2,
										$author$project$Update$Types$OtherUnit(id)));
						}
					} else {
						return A5($author$project$Update$Step$running, incoming, unit, release, run, fields);
					}
				}
			case 2:
				return ignore;
			case 4:
				return ignore;
			case 6:
				return ignore;
			case 7:
				return ignore;
			case 8:
				return ignore;
			case 9:
				return ignore;
			default:
				return ignore;
		}
	});
var $author$project$Update$update = F2(
	function (msg, model) {
		var event = function () {
			switch (msg.$) {
				case 0:
					var value = msg.a;
					return $elm$core$Maybe$Just(
						$author$project$Update$Wire$decode(value));
				case 1:
					return $elm$core$Maybe$Nothing;
				case 2:
					return $elm$core$Maybe$Nothing;
				case 3:
					return $elm$core$Maybe$Nothing;
				case 4:
					return $elm$core$Maybe$Nothing;
				case 5:
					return $elm$core$Maybe$Nothing;
				case 6:
					return $elm$core$Maybe$Nothing;
				case 7:
					return $elm$core$Maybe$Nothing;
				case 8:
					return $elm$core$Maybe$Nothing;
				case 9:
					return $elm$core$Maybe$Nothing;
				case 10:
					return $elm$core$Maybe$Nothing;
				case 11:
					return $elm$core$Maybe$Nothing;
				case 12:
					return $elm$core$Maybe$Nothing;
				default:
					return $elm$core$Maybe$Nothing;
			}
		}();
		var _v0 = function () {
			if (!event.$) {
				var ev = event.a;
				return A2($author$project$Update$Step$step, ev, model);
			} else {
				return A2($author$project$Update$Hand$hand, msg, model);
			}
		}();
		var next = _v0.a;
		var reqs = _v0.b;
		var held = (!_Utils_eq(
			$author$project$Update$holding(next),
			$author$project$Update$holding(model))) ? _List_fromArray(
			[
				$author$project$Update$Types$Hold(
				$author$project$Update$holding(next))
			]) : _List_Nil;
		return _Utils_Tuple3(
			next,
			$author$project$Update$send(
				_Utils_ap(held, reqs)),
			A2($elm$core$Maybe$andThen, $author$project$Update$endedLink, event));
	});
var $author$project$Model$Edit = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Model$EditRoute = F2(
	function (a, b) {
		return {$: 10, a: a, b: b};
	});
var $author$project$Model$FollowPart = function (a) {
	return {$: 5, a: a};
};
var $author$project$Model$Pick = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Protocol$RouteAmount = function (a) {
	return {$: 0, a: a};
};
var $author$project$Protocol$Amount = $elm$core$Basics$identity;
var $author$project$Protocol$amount = function (n) {
	return ((_Utils_cmp(n, -127) > -1) && (n <= 127)) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
};
var $author$project$Model$Decline = function (a) {
	return {$: 18, a: a};
};
var $author$project$Ui$Control$Number = function (a) {
	return {$: 0, a: a};
};
var $author$project$Ui$Control$Option = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Routes$Amount = $elm$core$Basics$identity;
var $elm$core$Basics$clamp = F3(
	function (low, high, number) {
		return (_Utils_cmp(number, low) < 0) ? low : ((_Utils_cmp(number, high) > 0) ? high : number);
	});
var $author$project$Ui$Routes$amount = A2(
	$elm$core$Basics$composeR,
	A2($elm$core$Basics$clamp, -100, 100),
	$elm$core$Basics$identity);
var $author$project$Ui$Routes$amountFromNorm = function (t) {
	return $author$project$Ui$Routes$amount(
		$elm$core$Basics$round(
			(A3($elm$core$Basics$clamp, 0, 1, t) - 0.5) * 200));
};
var $author$project$Ui$Routes$amountValue = function (_v0) {
	var a = _v0;
	return a;
};
var $author$project$Ui$Control$roundAway = function (x) {
	return (x >= 0) ? $elm$core$Basics$floor(x + 0.5) : (-$elm$core$Basics$floor((-x) + 0.5));
};
var $author$project$Ui$Control$onStep = F2(
	function (p, v) {
		return (p.gs > 0) ? ($author$project$Ui$Control$roundAway(v / p.gs) * p.gs) : v;
	});
var $author$project$Ui$Control$stored = F2(
	function (p, v) {
		return $elm$core$Basics$round(
			A3($elm$core$Basics$clamp, p.dj, p.de, v) * 10000) / 10000;
	});
var $author$project$Ui$Control$scaleOf = function (p) {
	return p.cB;
};
var $author$project$Ui$Control$valueAt = F2(
	function (p, t) {
		var _v0 = $author$project$Ui$Control$scaleOf(p);
		if (!_v0) {
			return p.dj + (t * (p.de - p.dj));
		} else {
			return p.dj * A2(
				$elm$core$Basics$pow,
				2,
				t * A2($elm$core$Basics$logBase, 2, p.de / p.dj));
		}
	});
var $author$project$Ui$Control$atNorm = F2(
	function (p, t) {
		var v = A2(
			$author$project$Ui$Control$valueAt,
			p,
			A3($elm$core$Basics$clamp, 0, 1, t));
		return A2(
			$author$project$Ui$Control$stored,
			p,
			function () {
				var _v0 = p.db;
				switch (_v0) {
					case 1:
						return A2($author$project$Ui$Control$onStep, p, v);
					case 0:
						return v;
					case 2:
						return v;
					default:
						return v;
				}
			}());
	});
var $author$project$Ui$Routes$cables = function (_v0) {
	var r = _v0;
	return r.at;
};
var $author$project$Ui$Routes$destOption = function (_v0) {
	var i = _v0.a;
	return i;
};
var $author$project$View$EnginePage$boxAt = function (t) {
	return A3(
		$elm$core$Basics$clamp,
		-127,
		127,
		$elm$core$Basics$round(
			((A3($elm$core$Basics$clamp, 0, 1, t) * 2) - 1) * 127));
};
var $author$project$Ui$Control$Default = {$: 2};
var $author$project$View$EnginePage$isChoice = function (p) {
	var _v0 = p.db;
	switch (_v0) {
		case 0:
			return false;
		case 1:
			return false;
		case 2:
			return true;
		default:
			return true;
	}
};
var $author$project$Ui$Control$want = F3(
	function (a, w, _v0) {
		var d = _v0;
		var first = A2(
			$elm$core$Maybe$withDefault,
			d.cs,
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$first,
				A2(
					$elm$core$Dict$get,
					$author$project$Addr$key(a),
					d.aX)));
		return {
			cs: d.cs + 1,
			aX: A3(
				$elm$core$Dict$insert,
				$author$project$Addr$key(a),
				_Utils_Tuple2(
					first,
					_Utils_Tuple2(a, w)),
				d.aX)
		};
	});
var $author$project$View$EnginePage$want = F3(
	function (a, w, s) {
		return _Utils_update(
			s,
			{
				af: A3($author$project$Ui$Control$want, a, w, s.af)
			});
	});
var $author$project$View$EnginePage$described = F2(
	function (param, state) {
		return $author$project$View$EnginePage$isChoice(param) ? A2(
			$elm$core$Maybe$withDefault,
			state,
			A2(
				$elm$core$Maybe$map,
				function (idx) {
					return A3(
						$author$project$View$EnginePage$want,
						param.cQ,
						$author$project$Ui$Control$Option(idx),
						state);
				},
				$author$project$Protocol$optIndex(
					$elm$core$Basics$round(param.ft)))) : A3(
			$author$project$View$EnginePage$want,
			param.cQ,
			$author$project$Ui$Control$Number(param.ft),
			state);
	});
var $author$project$Ui$Control$nudged = F2(
	function (p, n) {
		var notch = function (_v6) {
			return A2($author$project$Ui$Control$atNorm, p, n.c3 + (n.cT * n.dN));
		};
		var _v0 = _Utils_Tuple2(p.db, p.gs > 0);
		switch (_v0.a) {
			case 1:
				if (_v0.b) {
					var _v1 = _v0.a;
					return A2(
						$author$project$Ui$Control$stored,
						p,
						($author$project$Ui$Control$roundAway(
							A2(
								$author$project$Ui$Control$valueAt,
								p,
								A3($elm$core$Basics$clamp, 0, 1, n.c3)) / p.gs) + n.cT) * p.gs);
				} else {
					var _v2 = _v0.a;
					return notch(0);
				}
			case 0:
				var _v3 = _v0.a;
				return notch(0);
			case 2:
				var _v4 = _v0.a;
				return notch(0);
			default:
				var _v5 = _v0.a;
				return notch(0);
		}
	});
var $author$project$View$EnginePage$paramOf = F2(
	function (m, a) {
		var _v0 = A3($author$project$Schema$paramIn, m.V, a, m.m);
		if (!_v0.$) {
			var p = _v0.a;
			return $elm$core$Maybe$Just(p);
		} else {
			return A3($author$project$Schema$paramIn, m.V, a, m.az);
		}
	});
var $author$project$Model$refusal = F2(
	function (a, m) {
		return A2(
			$elm$core$Dict$get,
			$author$project$Addr$key(a),
			m.l);
	});
var $author$project$View$EnginePage$intendParam = F3(
	function (m, intent, s) {
		var on = F2(
			function (a, f) {
				return A2(
					$elm$core$Maybe$withDefault,
					s,
					A2(
						$elm$core$Maybe$map,
						f,
						A2($author$project$View$EnginePage$paramOf, m, a)));
			});
		switch (intent.$) {
			case 0:
				var a = intent.a;
				var t = intent.b;
				return A2(
					on,
					a,
					function (p) {
						return A3(
							$author$project$View$EnginePage$want,
							p.cQ,
							$author$project$Ui$Control$Number(
								A2($author$project$Ui$Control$atNorm, p, t)),
							s);
					});
			case 1:
				var a = intent.a;
				var n = intent.b;
				return A2(
					on,
					a,
					function (p) {
						return A3(
							$author$project$View$EnginePage$want,
							p.cQ,
							$author$project$Ui$Control$Number(
								A2($author$project$Ui$Control$nudged, p, n)),
							s);
					});
			case 2:
				var a = intent.a;
				var i = intent.b;
				return A3(
					$author$project$View$EnginePage$want,
					a,
					$author$project$Ui$Control$Option(i),
					s);
			default:
				var a = intent.a;
				return A2(
					on,
					a,
					function (p) {
						var _v1 = s.H;
						if (!_v1.$) {
							var asked = _v1.a;
							return A3(
								$author$project$View$EnginePage$want,
								p.cQ,
								$author$project$Ui$Control$Default,
								_Utils_update(
									s,
									{
										H: $author$project$View$EnginePage$UnitDefault(
											A2(
												$elm$core$List$cons,
												{
													bN: p,
													dD: A2($author$project$Model$refusal, p.cQ, m)
												},
												A2(
													$elm$core$List$filter,
													function (ask) {
														return !_Utils_eq(ask.bN.cQ, p.cQ);
													},
													asked)))
									}));
						} else {
							return A2($author$project$View$EnginePage$described, p, s);
						}
					});
		}
	});
var $author$project$View$EnginePage$intentAddr = function (intent) {
	switch (intent.$) {
		case 0:
			var a = intent.a;
			return a;
		case 1:
			var a = intent.a;
			return a;
		case 2:
			var a = intent.a;
			return a;
		default:
			var a = intent.a;
			return a;
	}
};
var $author$project$Flow$target = F2(
	function (like, _v0) {
		var f = _v0;
		var k = $author$project$Flow$keyOf(like);
		var _v1 = A2($elm$core$Dict$get, k, f.k);
		if (!_v1.$) {
			var _v2 = _v1.a;
			var e = _v2.b;
			return $elm$core$Maybe$Just(e);
		} else {
			var _v3 = A2(
				$elm$core$Maybe$andThen,
				function (e) {
					return _Utils_eq(
						$author$project$Flow$keyOf(e),
						k) ? $elm$core$Maybe$Just(e) : $elm$core$Maybe$Nothing;
				},
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.g;
					},
					f.w));
			if (!_v3.$) {
				var e = _v3.a;
				return $elm$core$Maybe$Just(e);
			} else {
				return A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.g;
					},
					A2($elm$core$Dict$get, k, f.i));
			}
		}
	});
var $author$project$Model$pendingRoute = F2(
	function (c, m) {
		var _v0 = A2(
			$author$project$Flow$target,
			A2($author$project$Flow$RouteOf, c, $author$project$Protocol$RouteOff),
			m.c);
		if (!_v0.$) {
			if (_v0.a.$ === 1) {
				var _v1 = _v0.a;
				var to = _v1.b;
				return $elm$core$Maybe$Just(to);
			} else {
				var _v2 = _v0.a;
				return $elm$core$Maybe$Nothing;
			}
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$View$EnginePage$partRoute = F3(
	function (m, s, a) {
		return A2(
			$elm$core$Maybe$map,
			function (_v0) {
				var c = _v0.a;
				var r = _v0.b;
				var _v1 = A2(
					$elm$core$Dict$get,
					$author$project$Addr$key(a),
					s.ak);
				if (!_v1.$) {
					var _v2 = _v1.a;
					var n = _v2.b;
					return _Utils_Tuple2(c, n);
				} else {
					var _v3 = A2($author$project$Model$pendingRoute, c, m);
					if (!_v3.$) {
						if (!_v3.a.$) {
							var x = _v3.a.a;
							return _Utils_Tuple2(
								c,
								$author$project$Protocol$amountToInt(x));
						} else {
							var _v4 = _v3.a;
							return _Utils_Tuple2(c, r.cR);
						}
					} else {
						return _Utils_Tuple2(c, r.cR);
					}
				}
			},
			A3(
				$elm$core$Maybe$map2,
				$elm$core$Tuple$pair,
				$author$project$Protocol$cell(
					$author$project$Addr$key(a)),
				A2(
					$elm$core$Dict$get,
					$author$project$Addr$key(a),
					m.ac)));
	});
var $author$project$View$EnginePage$wantRoute = F3(
	function (c, n, s) {
		return _Utils_update(
			s,
			{
				ak: A3(
					$elm$core$Dict$insert,
					$author$project$Protocol$cellKey(c),
					_Utils_Tuple2(c, n),
					s.ak)
			});
	});
var $author$project$View$EnginePage$intend = F3(
	function (m, intent, s) {
		var _v0 = A3(
			$author$project$View$EnginePage$partRoute,
			m,
			s,
			$author$project$View$EnginePage$intentAddr(intent));
		if (!_v0.$) {
			var _v1 = _v0.a;
			var c = _v1.a;
			switch (intent.$) {
				case 0:
					var t = intent.b;
					return A3(
						$author$project$View$EnginePage$wantRoute,
						c,
						$author$project$View$EnginePage$boxAt(t),
						s);
				case 1:
					var n = intent.b;
					return A3(
						$author$project$View$EnginePage$wantRoute,
						c,
						$author$project$View$EnginePage$boxAt(n.c3 + (n.cT * n.dN)),
						s);
				case 2:
					return s;
				default:
					return s;
			}
		} else {
			return A3($author$project$View$EnginePage$intendParam, m, intent, s);
		}
	});
var $author$project$View$EnginePage$reached = function (h) {
	switch (h.$) {
		case 0:
			var a = h.a;
			return $elm$core$Maybe$Just(a);
		case 3:
			var a = h.a;
			return $elm$core$Maybe$Just(a);
		case 4:
			var a = h.a;
			return $elm$core$Maybe$Just(a);
		case 5:
			var a = h.a;
			return $elm$core$Maybe$Just(a);
		case 1:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Ui$Control$Continuous = function (a) {
	return {$: 0, a: a};
};
var $author$project$View$EnginePage$normOfBox = function (n) {
	return ((n / 127) + 1) / 2;
};
var $author$project$Ui$Control$Discrete = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Control$Chosen = $elm$core$Basics$identity;
var $author$project$Ui$Control$Clear = {$: 0};
var $author$project$Ui$Control$On = function (a) {
	return {$: 0, a: a};
};
var $author$project$Ui$Control$chosen = function (i) {
	return {
		bu: $author$project$Ui$Control$On(i),
		Q: $author$project$Ui$Control$Clear
	};
};
var $author$project$Ui$Control$Dimmed = function (a) {
	return {$: 2, a: a};
};
var $author$project$Ui$Control$dimmedChoice = F2(
	function (words, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{
				Q: $author$project$Ui$Control$Dimmed(words)
			});
	});
var $author$project$Ui$Control$NoValue = {$: 2};
var $author$project$Ui$Control$noValue = {bu: $author$project$Ui$Control$NoValue, Q: $author$project$Ui$Control$Clear};
var $author$project$Ui$Control$NotInList = {$: 1};
var $author$project$Ui$Control$notInList = {bu: $author$project$Ui$Control$NotInList, Q: $author$project$Ui$Control$Clear};
var $author$project$Ui$Control$Refused = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Control$refusedChoice = F2(
	function (why, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{
				Q: $author$project$Ui$Control$Refused(why)
			});
	});
var $author$project$View$EnginePage$chosen = F2(
	function (m, p) {
		var on = function (value) {
			var _v3 = A2(
				$elm$core$Maybe$andThen,
				function (index) {
					return $elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (_v4) {
								var option = _v4.a;
								return _Utils_eq(option, index);
							},
							p.bJ));
				},
				$author$project$Protocol$optIndex(
					$elm$core$Basics$round(value)));
			if (!_v3.$) {
				var _v5 = _v3.a;
				var listed = _v5.a;
				return $author$project$Ui$Control$chosen(listed);
			} else {
				return $author$project$Ui$Control$notInList;
			}
		};
		var c = function () {
			var _v1 = A2($author$project$Model$shown, p.cQ, m);
			if (!_v1.$) {
				var v = _v1.a;
				var _v2 = v.c$;
				if (!_v2.$) {
					var dim = _v2.a;
					return A2(
						$author$project$Ui$Control$dimmedChoice,
						dim.aD,
						on(
							A2($author$project$Ui$Control$atNorm, p, dim.bI)));
				} else {
					return on(v.aU);
				}
			} else {
				return $author$project$Ui$Control$noValue;
			}
		}();
		var _v0 = A2($author$project$Model$refusal, p.cQ, m);
		if (!_v0.$) {
			var why = _v0.a;
			return A2($author$project$Ui$Control$refusedChoice, why, c);
		} else {
			return c;
		}
	});
var $author$project$Ui$Control$current = function (_v0) {
	var c = _v0;
	var _v1 = c.bu;
	switch (_v1.$) {
		case 0:
			var i = _v1.a;
			return $elm$core$Maybe$Just(i);
		case 1:
			return $elm$core$Maybe$Nothing;
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Ui$Control$normOf = F2(
	function (p, v) {
		return A3(
			$elm$core$Basics$clamp,
			0,
			1,
			function () {
				var _v0 = $author$project$Ui$Control$scaleOf(p);
				if (!_v0) {
					return _Utils_eq(p.de, p.dj) ? 0 : ((v - p.dj) / (p.de - p.dj));
				} else {
					return ((p.dj <= 0) || ((v <= 0) || _Utils_eq(p.de, p.dj))) ? 0 : (A2($elm$core$Basics$logBase, 2, v / p.dj) / A2($elm$core$Basics$logBase, 2, p.de / p.dj));
				}
			}());
	});
var $author$project$Model$pending = F2(
	function (a, m) {
		var _v0 = A2(
			$author$project$Flow$target,
			A2(
				$author$project$Flow$SetTo,
				a,
				$author$project$Protocol$Num(0)),
			m.c);
		if (!_v0.$) {
			if (!_v0.a.$) {
				var _v1 = _v0.a;
				var v = _v1.b;
				return $elm$core$Maybe$Just(v);
			} else {
				var _v2 = _v0.a;
				return $elm$core$Maybe$Nothing;
			}
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$View$EnginePage$wantOf = function (v) {
	switch (v.$) {
		case 0:
			var x = v.a;
			return $elm$core$Maybe$Just(
				$author$project$Ui$Control$Number(x));
		case 2:
			var i = v.a;
			return $elm$core$Maybe$Just(
				$author$project$Ui$Control$Option(i));
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Ui$Control$wanted = F2(
	function (a, _v0) {
		var d = _v0;
		return A2(
			$elm$core$Maybe$map,
			A2($elm$core$Basics$composeR, $elm$core$Tuple$second, $elm$core$Tuple$second),
			A2(
				$elm$core$Dict$get,
				$author$project$Addr$key(a),
				d.aX));
	});
var $author$project$Ui$Control$wheelNorm = function (p) {
	var travel = function () {
		var _v0 = $author$project$Ui$Control$scaleOf(p);
		if (!_v0) {
			return p.de - p.dj;
		} else {
			return A2($elm$core$Basics$logBase, 2, p.de / p.dj);
		}
	}();
	return (travel <= 0) ? (1 / 64) : A2($elm$core$Basics$max, 1 / 64, p.gs / travel);
};
var $author$project$View$EnginePage$paramTarget = F3(
	function (m, s, a) {
		return A2(
			$elm$core$Maybe$andThen,
			function (p) {
				var local = function () {
					var _v4 = A2($author$project$Ui$Control$wanted, p.cQ, s.af);
					if (!_v4.$) {
						var w = _v4.a;
						return $elm$core$Maybe$Just(w);
					} else {
						return A2(
							$elm$core$Maybe$andThen,
							$author$project$View$EnginePage$wantOf,
							A2($author$project$Model$pending, p.cQ, m));
					}
				}();
				return $author$project$View$EnginePage$isChoice(p) ? A2(
					$elm$core$Maybe$map,
					function (i) {
						return $author$project$Ui$Control$Discrete(
							{
								dY: i,
								bJ: A2($elm$core$List$map, $elm$core$Tuple$first, p.bJ)
							});
					},
					function () {
						if (!local.$) {
							switch (local.a.$) {
								case 1:
									var i = local.a.a;
									return $elm$core$Maybe$Just(i);
								case 0:
									return $author$project$Ui$Control$current(
										A2($author$project$View$EnginePage$chosen, m, p));
								default:
									var _v1 = local.a;
									return $author$project$Ui$Control$current(
										A2($author$project$View$EnginePage$chosen, m, p));
							}
						} else {
							return $author$project$Ui$Control$current(
								A2($author$project$View$EnginePage$chosen, m, p));
						}
					}()) : A2(
					$elm$core$Maybe$map,
					function (v) {
						return $author$project$Ui$Control$Continuous(
							{
								bI: function () {
									if (!local.$) {
										switch (local.a.$) {
											case 0:
												var x = local.a.a;
												return A2($author$project$Ui$Control$normOf, p, x);
											case 1:
												return v.bI;
											default:
												var _v3 = local.a;
												return v.bI;
										}
									} else {
										return v.bI;
									}
								}(),
								dN: $author$project$Ui$Control$wheelNorm(p)
							});
					},
					A2($author$project$Model$shown, p.cQ, m));
			},
			A2($author$project$View$EnginePage$paramOf, m, a));
	});
var $author$project$View$EnginePage$routeWheel = 1 / 64;
var $author$project$View$EnginePage$target = F3(
	function (m, s, a) {
		var _v0 = A3($author$project$View$EnginePage$partRoute, m, s, a);
		if (!_v0.$) {
			var _v1 = _v0.a;
			var n = _v1.b;
			return $elm$core$Maybe$Just(
				$author$project$Ui$Control$Continuous(
					{
						bI: $author$project$View$EnginePage$normOfBox(n),
						dN: $author$project$View$EnginePage$routeWheel
					}));
		} else {
			return A3($author$project$View$EnginePage$paramTarget, m, s, a);
		}
	});
var $author$project$Ui$Control$Dragging = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Control$Nudge = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Ui$Control$Restore = function (a) {
	return {$: 3, a: a};
};
var $author$project$Ui$Control$SetNorm = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Ui$Control$SetOption = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Ui$Control$at = F2(
	function (i, xs) {
		return $elm$core$List$head(
			A2($elm$core$List$drop, i, xs));
	});
var $author$project$Ui$Control$dragIndex = F3(
	function (_v0, startY, y) {
		var n = _v0.f2;
		var from = _v0.c3;
		return A3(
			$elm$core$Basics$clamp,
			0,
			A2($elm$core$Basics$max, 0, n - 1),
			from + $elm$core$Basics$round(
				(startY - y) / A2($elm$core$Basics$max, 5, 180 / n)));
	});
var $author$project$Ui$Control$dragNorm = F3(
	function (_v0, startY, y) {
		var px = _v0.ba;
		var from = _v0.c3;
		return A3($elm$core$Basics$clamp, 0, 1, from + ((startY - y) / px));
	});
var $author$project$Ui$Control$positionOf = F2(
	function (x, xs) {
		return A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$first,
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (_v0) {
						var y = _v0.b;
						return _Utils_eq(y, x);
					},
					A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, xs))));
	});
var $author$project$Ui$Control$travelPx = function (t) {
	switch (t) {
		case 0:
			return 150;
		case 1:
			return 240;
		case 2:
			return 60;
		default:
			return 240;
	}
};
var $author$project$Ui$Control$update = F3(
	function (lookup, msg, held) {
		switch (msg.$) {
			case 0:
				var a = msg.a;
				var t = msg.b;
				var y = msg.c;
				var _v1 = lookup(a);
				if (!_v1.$) {
					var from = _v1.a;
					return _Utils_Tuple2(
						$author$project$Ui$Control$Dragging(
							{cQ: a, c3: from, dF: y, e1: t}),
						_List_Nil);
				} else {
					return _Utils_Tuple2(held, _List_Nil);
				}
			case 1:
				var y = msg.a;
				if (held.$ === 1) {
					var d = held.a;
					return _Utils_Tuple2(
						held,
						function () {
							var _v3 = d.c3;
							if (!_v3.$) {
								var c = _v3.a;
								return _List_fromArray(
									[
										A2(
										$author$project$Ui$Control$SetNorm,
										d.cQ,
										A3(
											$author$project$Ui$Control$dragNorm,
											{
												c3: c.bI,
												ba: $author$project$Ui$Control$travelPx(d.e1)
											},
											d.dF,
											y))
									]);
							} else {
								var o = _v3.a;
								return A2(
									$elm$core$Maybe$withDefault,
									_List_Nil,
									A2(
										$elm$core$Maybe$map,
										function (i) {
											return _List_fromArray(
												[
													A2($author$project$Ui$Control$SetOption, d.cQ, i)
												]);
										},
										A2(
											$elm$core$Maybe$andThen,
											function (i) {
												return A2($author$project$Ui$Control$at, i, o.bJ);
											},
											A2(
												$elm$core$Maybe$map,
												function (from) {
													return A3(
														$author$project$Ui$Control$dragIndex,
														{
															c3: from,
															f2: $elm$core$List$length(o.bJ)
														},
														d.dF,
														y);
												},
												A2($author$project$Ui$Control$positionOf, o.dY, o.bJ)))));
							}
						}());
				} else {
					return _Utils_Tuple2(held, _List_Nil);
				}
			case 2:
				return _Utils_Tuple2($author$project$Ui$Control$Idle, _List_Nil);
			case 3:
				var a = msg.a;
				var dir = msg.b;
				var sign = function () {
					if (!dir) {
						return 1;
					} else {
						return -1;
					}
				}();
				return _Utils_Tuple2(
					held,
					function () {
						var _v4 = lookup(a);
						if (!_v4.$) {
							if (!_v4.a.$) {
								var c = _v4.a.a;
								return _List_fromArray(
									[
										A2(
										$author$project$Ui$Control$Nudge,
										a,
										{cT: sign, c3: c.bI, dN: c.dN})
									]);
							} else {
								var o = _v4.a.a;
								return A2(
									$elm$core$Maybe$withDefault,
									_List_Nil,
									A2(
										$elm$core$Maybe$map,
										function (i) {
											return _List_fromArray(
												[
													A2($author$project$Ui$Control$SetOption, a, i)
												]);
										},
										A2(
											$elm$core$Maybe$andThen,
											function (p) {
												return A2(
													$author$project$Ui$Control$at,
													A3(
														$elm$core$Basics$clamp,
														0,
														$elm$core$List$length(o.bJ) - 1,
														p + sign),
													o.bJ);
											},
											A2($author$project$Ui$Control$positionOf, o.dY, o.bJ))));
							}
						} else {
							return _List_Nil;
						}
					}());
			case 4:
				var a = msg.a;
				var i = msg.b;
				return _Utils_Tuple2(
					held,
					_List_fromArray(
						[
							A2($author$project$Ui$Control$SetOption, a, i)
						]));
			default:
				var a = msg.a;
				return _Utils_Tuple2(
					held,
					_List_fromArray(
						[
							$author$project$Ui$Control$Restore(a)
						]));
		}
	});
var $author$project$View$EnginePage$hand = F3(
	function (m, h, s) {
		var unread = function () {
			var _v1 = $author$project$View$EnginePage$reached(h);
			if (!_v1.$) {
				var a = _v1.a;
				return ($author$project$Model$readingPage(m) && _Utils_eq(
					A3($author$project$View$EnginePage$target, m, s, a),
					$elm$core$Maybe$Nothing)) ? _List_fromArray(
					[
						$author$project$Model$Decline(
						'THE TURN OF ' + ($author$project$Addr$key(a) + ' WAS NOT SENT: THE BOX TOOK ANOTHER PART OR SOUND, READ NOW'))
					]) : _List_Nil;
			} else {
				return _List_Nil;
			}
		}();
		var _v0 = A3(
			$author$project$Ui$Control$update,
			A2($author$project$View$EnginePage$target, m, s),
			h,
			s.a0);
		var drag = _v0.a;
		var intents = _v0.b;
		return _Utils_Tuple2(
			A3(
				$elm$core$List$foldl,
				$author$project$View$EnginePage$intend(m),
				_Utils_update(
					s,
					{a0: drag}),
				intents),
			unread);
	});
var $author$project$Ui$Pad$number = function (p) {
	switch (p) {
		case 0:
			return 1;
		case 1:
			return 2;
		case 2:
			return 3;
		case 3:
			return 4;
		case 4:
			return 5;
		case 5:
			return 6;
		case 6:
			return 7;
		case 7:
			return 8;
		case 8:
			return 9;
		case 9:
			return 10;
		case 10:
			return 11;
		default:
			return 12;
	}
};
var $author$project$Ui$Pad$label = function (p) {
	return A3(
		$elm$core$String$padLeft,
		2,
		'0',
		$elm$core$String$fromInt(
			$author$project$Ui$Pad$number(p)));
};
var $author$project$View$EnginePage$newCable = 0.75;
var $author$project$Ui$Routes$Routes = $elm$core$Basics$identity;
var $author$project$Ui$Routes$add = F2(
	function (c, _v0) {
		var r = _v0;
		return _Utils_update(
			r,
			{
				at: _Utils_ap(
					A2(
						$elm$core$List$filter,
						function (x) {
							return (!_Utils_eq(x.c3, c.c3)) || (!_Utils_eq(x.dK, c.dK));
						},
						r.at),
					_List_fromArray(
						[c]))
			});
	});
var $author$project$View$EnginePage$lookup = function (k) {
	return A2(
		$elm$core$Basics$composeR,
		$elm$core$List$filter(
			A2(
				$elm$core$Basics$composeR,
				$elm$core$Tuple$first,
				$elm$core$Basics$eq(k))),
		A2(
			$elm$core$Basics$composeR,
			$elm$core$List$head,
			$elm$core$Maybe$map($elm$core$Tuple$second)));
};
var $author$project$Ui$Routes$new = F2(
	function (ss, ds) {
		return {at: _List_Nil, c_: ds, cH: ss};
	});
var $author$project$Ui$Routes$Dest = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Ui$Routes$dest = function (_v0) {
	var i = _v0.a;
	var name = _v0.b;
	return A2($author$project$Ui$Routes$Dest, i, name);
};
var $author$project$Schema$matrix = function (_v0) {
	var s = _v0;
	return s.cq;
};
var $author$project$Ui$Routes$Source = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Ui$Routes$source = function (_v0) {
	var i = _v0.a;
	var name = _v0.b;
	return A2($author$project$Ui$Routes$Source, i, name);
};
var $author$project$View$EnginePage$partJacks = function (m) {
	var routed = A2(
		$elm$core$List$filterMap,
		function (_v4) {
			var k = _v4.a;
			var r = _v4.b;
			return A2(
				$elm$core$Maybe$map,
				function (i) {
					return _Utils_Tuple3(
						A2($elm$core$String$left, i, k),
						A2($elm$core$String$dropLeft, i + 1, k),
						r.cR);
				},
				$elm$core$List$head(
					A2($elm$core$String$indexes, ':', k)));
		},
		$elm$core$Dict$toList(m.ac));
	var mtx = $author$project$Schema$matrix(m.cq);
	var indexed = function (make) {
		return A2(
			$elm$core$Basics$composeR,
			$elm$core$List$indexedMap(
				F2(
					function (i, _v3) {
						var k = _v3.a;
						var name = _v3.b;
						return A2(
							$elm$core$Maybe$map,
							function (ix) {
								return _Utils_Tuple2(
									k,
									make(
										_Utils_Tuple2(ix, name)));
							},
							$author$project$Protocol$optIndex(i));
					})),
			$elm$core$List$filterMap($elm$core$Basics$identity));
	};
	var fixed = A2(
		$elm$core$List$map,
		function (_v2) {
			var tag = _v2.a;
			var a = _v2.b;
			return _Utils_Tuple2(
				$author$project$Addr$key(a),
				tag);
		},
		mtx.ch);
	var named = A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, acc) {
				var d = _v0.b;
				return A2(
					$elm$core$List$any,
					function (_v1) {
						var k = _v1.a;
						return _Utils_eq(k, d);
					},
					acc) ? acc : _Utils_ap(
					acc,
					_List_fromArray(
						[
							_Utils_Tuple2(d, d)
						]));
			}),
		fixed,
		routed);
	return {
		c_: A2(indexed, $author$project$Ui$Routes$dest, named),
		dv: routed,
		cH: A2(indexed, $author$project$Ui$Routes$source, mtx.cH)
	};
};
var $author$project$View$EnginePage$partBay = function (m) {
	var jacks = $author$project$View$EnginePage$partJacks(m);
	var cable = function (_v0) {
		var s = _v0.a;
		var d = _v0.b;
		var a = _v0.c;
		return A4(
			$elm$core$Maybe$map3,
			F3(
				function (from, to, key) {
					return {
						cQ: key,
						cR: $author$project$Ui$Routes$amount(
							$elm$core$Basics$round((a * 100) / 127)),
						c3: from,
						dK: to
					};
				}),
			A2($author$project$View$EnginePage$lookup, s, jacks.cH),
			A2($author$project$View$EnginePage$lookup, d, jacks.c_),
			$author$project$Addr$fromWire(s + (':' + d)));
	};
	return A3(
		$elm$core$List$foldl,
		$author$project$Ui$Routes$add,
		A2(
			$author$project$Ui$Routes$new,
			A2($elm$core$List$map, $elm$core$Tuple$second, jacks.cH),
			A2($elm$core$List$map, $elm$core$Tuple$second, jacks.c_)),
		A2($elm$core$List$filterMap, cable, jacks.dv));
};
var $author$project$View$EnginePage$wordOf = function (jack) {
	return A2(
		$elm$core$Basics$composeR,
		$elm$core$List$filter(
			A2(
				$elm$core$Basics$composeR,
				$elm$core$Tuple$second,
				$elm$core$Basics$eq(jack))),
		A2(
			$elm$core$Basics$composeR,
			$elm$core$List$head,
			$elm$core$Maybe$map($elm$core$Tuple$first)));
};
var $author$project$View$EnginePage$partCell = F3(
	function (m, from, to) {
		var jacks = $author$project$View$EnginePage$partJacks(m);
		return A2(
			$elm$core$Maybe$andThen,
			$author$project$Protocol$cell,
			A3(
				$elm$core$Maybe$map2,
				F2(
					function (s, d) {
						return s + (':' + d);
					}),
				A2($author$project$View$EnginePage$wordOf, from, jacks.cH),
				A2($author$project$View$EnginePage$wordOf, to, jacks.c_)));
	});
var $author$project$Addr$Pad = F2(
	function (a, b) {
		return {$: 12, a: a, b: b};
	});
var $author$project$Addr$PadRoute = function (a) {
	return {$: 5, a: a};
};
var $author$project$Layout$Shared$errOf = function (r) {
	if (!r.$) {
		return $elm$core$Maybe$Nothing;
	} else {
		var e = r.a;
		return $elm$core$Maybe$Just(e);
	}
};
var $author$project$Addr$envNumber = function (e) {
	switch (e) {
		case 0:
			return 1;
		case 1:
			return 2;
		default:
			return 3;
	}
};
var $author$project$Addr$lfoNumber = function (l) {
	switch (l) {
		case 0:
			return 1;
		case 1:
			return 2;
		default:
			return 3;
	}
};
var $author$project$Addr$operatorLetter = function (o) {
	switch (o) {
		case 0:
			return 'A';
		case 1:
			return 'B';
		case 2:
			return 'C';
		case 3:
			return 'D';
		case 4:
			return 'E';
		default:
			return 'F';
	}
};
var $author$project$Addr$routeNumber = function (r) {
	switch (r) {
		case 0:
			return 1;
		case 1:
			return 2;
		case 2:
			return 3;
		default:
			return 4;
	}
};
var $author$project$Addr$padSuffix = function (part) {
	switch (part.$) {
		case 0:
			return '';
		case 1:
			return '_AMP';
		case 2:
			return '_ENV';
		case 3:
			return '_LFO';
		case 4:
			return '_FLT';
		default:
			var r = part.a;
			return '_RT' + $elm$core$String$fromInt(
				$author$project$Addr$routeNumber(r));
	}
};
var $author$project$Addr$blockName = function (b) {
	switch (b.$) {
		case 0:
			return 'PITCH';
		case 1:
			return 'FILTER';
		case 2:
			return 'VOICEFX';
		case 3:
			return 'OUT';
		case 4:
			var e = b.a;
			return 'ENV' + $elm$core$String$fromInt(
				$author$project$Addr$envNumber(e));
		case 5:
			var l = b.a;
			return 'LFO' + $elm$core$String$fromInt(
				$author$project$Addr$lfoNumber(l));
		case 6:
			return 'ALGO';
		case 7:
			var o = b.a;
			return 'OP_' + $author$project$Addr$operatorLetter(o);
		case 8:
			return 'VA';
		case 9:
			return 'MODAL';
		case 10:
			return 'TAPE_ENG';
		case 11:
			return 'KIT';
		default:
			var p = b.a;
			var part = b.b;
			return 'PAD' + ($elm$core$String$fromInt(
				$author$project$Ui$Pad$number(p)) + $author$project$Addr$padSuffix(part));
	}
};
var $author$project$Addr$at = F2(
	function (b, _v0) {
		var f = _v0;
		return $author$project$Addr$blockName(b) + ('.' + f);
	});
var $author$project$Addr$Field = $elm$core$Basics$identity;
var $author$project$Addr$unitChar = function (c) {
	return $elm$core$Char$isUpper(c) || ($elm$core$Char$isDigit(c) || ((c === '_') || (c === '.')));
};
var $author$project$Addr$field = function (w) {
	return ((w !== '') && ((!A2($elm$core$String$startsWith, '.', w)) && ((!A2($elm$core$String$endsWith, '.', w)) && A2($elm$core$String$all, $author$project$Addr$unitChar, w)))) ? $elm$core$Maybe$Just(w) : $elm$core$Maybe$Nothing;
};
var $author$project$Addr$named = F2(
	function (b, w) {
		return A2(
			$elm$core$Result$fromMaybe,
			$author$project$Addr$blockName(b) + ('.' + w),
			A2(
				$elm$core$Maybe$map,
				$author$project$Addr$at(b),
				$author$project$Addr$field(w)));
	});
var $author$project$Addr$Rt1 = 0;
var $author$project$Addr$Rt2 = 1;
var $author$project$Addr$Rt3 = 2;
var $author$project$Addr$Rt4 = 3;
var $author$project$Addr$routeSlots = _List_fromArray(
	[0, 1, 2, 3]);
var $author$project$Layout$Shared$builtRoutes = function (p) {
	return A2(
		$elm$core$List$map,
		function (k) {
			var at = $author$project$Addr$named(
				A2(
					$author$project$Addr$Pad,
					p,
					$author$project$Addr$PadRoute(k)));
			var _v0 = _Utils_Tuple3(
				at('SOURCE'),
				at('DEST'),
				at('AMOUNT'));
			if (((!_v0.a.$) && (!_v0.b.$)) && (!_v0.c.$)) {
				var source = _v0.a.a;
				var dest = _v0.b.a;
				var amount = _v0.c.a;
				return $elm$core$Result$Ok(
					{cR: amount, cZ: dest, dB: source});
			} else {
				var s = _v0.a;
				var d = _v0.b;
				var a = _v0.c;
				return $elm$core$Result$Err(
					A2(
						$elm$core$List$filterMap,
						$author$project$Layout$Shared$errOf,
						_List_fromArray(
							[s, d, a])));
			}
		},
		$author$project$Addr$routeSlots);
};
var $author$project$Layout$Shared$padRoutes = function (p) {
	return A2(
		$elm$core$List$filterMap,
		$elm$core$Result$toMaybe,
		$author$project$Layout$Shared$builtRoutes(p));
};
var $author$project$View$EnginePage$routesNow = F2(
	function (m, p) {
		return A2(
			$elm$core$List$map,
			function (r) {
				var option = function (a) {
					return A2(
						$elm$core$Maybe$andThen,
						function (q) {
							return A2(
								$elm$core$Maybe$andThen,
								function (i) {
									return $elm$core$List$head(
										A2(
											$elm$core$List$filter,
											function (_v0) {
												var k = _v0.a;
												return _Utils_eq(k, i);
											},
											q.bJ));
								},
								$author$project$Ui$Control$current(
									A2($author$project$View$EnginePage$chosen, m, q)));
						},
						A2($author$project$View$EnginePage$paramOf, m, a));
				};
				var amount = A2($author$project$View$EnginePage$paramOf, m, r.cR);
				return {
					cR: amount,
					c3: A2(
						$elm$core$Maybe$map,
						$author$project$Ui$Routes$source,
						option(r.dB)),
					a8: A2(
						$elm$core$Maybe$withDefault,
						false,
						A3(
							$elm$core$Maybe$map2,
							F2(
								function (v, ap) {
									return _Utils_cmp(
										$elm$core$Basics$abs(v.aU),
										ap.gs / 2) > -1;
								}),
							A2($author$project$Model$shown, r.cR, m),
							amount)),
					aC: r,
					dK: A2(
						$elm$core$Maybe$map,
						$author$project$Ui$Routes$dest,
						option(r.cZ))
				};
			},
			$author$project$Layout$Shared$padRoutes(p));
	});
var $author$project$Ui$Routes$sourceOption = function (_v0) {
	var i = _v0.a;
	return i;
};
var $author$project$View$EnginePage$bayEffect = F4(
	function (m, id, effect, s) {
		var _v0 = _Utils_Tuple2(id, effect);
		switch (_v0.b.$) {
			case 2:
				var h = _v0.b.a;
				return A3($author$project$View$EnginePage$hand, m, h, s);
			case 0:
				if (!_v0.a.$) {
					var _v1 = _v0.a;
					var _v2 = _v0.b;
					var from = _v2.a;
					var to = _v2.b;
					return A2(
						$elm$core$List$any,
						function (c) {
							return _Utils_eq(c.c3, from) && _Utils_eq(c.dK, to);
						},
						$author$project$Ui$Routes$cables(
							$author$project$View$EnginePage$partBay(m))) ? _Utils_Tuple2(s, _List_Nil) : _Utils_Tuple2(
						s,
						A2(
							$elm$core$Maybe$withDefault,
							_List_Nil,
							A3(
								$elm$core$Maybe$map2,
								F2(
									function (c, a) {
										return _List_fromArray(
											[
												A2(
												$author$project$Model$EditRoute,
												c,
												$author$project$Protocol$RouteAmount(a))
											]);
									}),
								A3($author$project$View$EnginePage$partCell, m, from, to),
								$author$project$Protocol$amount(
									$elm$core$Basics$round(
										($author$project$Ui$Routes$amountValue(
											$author$project$Ui$Routes$amountFromNorm($author$project$View$EnginePage$newCable)) * 127) / 100)))));
				} else {
					var p = _v0.a.a;
					var _v5 = _v0.b;
					var from = _v5.a;
					var to = _v5.b;
					var routes = A2($author$project$View$EnginePage$routesNow, m, p);
					if (A2(
						$elm$core$List$any,
						function (r) {
							return r.a8 && (_Utils_eq(
								r.c3,
								$elm$core$Maybe$Just(from)) && _Utils_eq(
								r.dK,
								$elm$core$Maybe$Just(to)));
						},
						routes)) {
						return _Utils_Tuple2(s, _List_Nil);
					} else {
						var _v6 = $elm$core$List$head(
							A2(
								$elm$core$List$filter,
								A2(
									$elm$core$Basics$composeR,
									function ($) {
										return $.a8;
									},
									$elm$core$Basics$not),
								routes));
						if (!_v6.$) {
							var r = _v6.a;
							return _Utils_Tuple2(
								function (st) {
									return A2(
										$elm$core$Maybe$withDefault,
										st,
										A2(
											$elm$core$Maybe$map,
											function (ap) {
												return A3(
													$author$project$View$EnginePage$want,
													ap.cQ,
													$author$project$Ui$Control$Number(
														A2($author$project$Ui$Control$atNorm, ap, $author$project$View$EnginePage$newCable)),
													st);
											},
											A2($author$project$View$EnginePage$paramOf, m, r.aC.cR)));
								}(
									A3(
										$author$project$View$EnginePage$want,
										r.aC.cZ,
										$author$project$Ui$Control$Option(
											$author$project$Ui$Routes$destOption(to)),
										A3(
											$author$project$View$EnginePage$want,
											r.aC.dB,
											$author$project$Ui$Control$Option(
												$author$project$Ui$Routes$sourceOption(from)),
											s))),
								_List_Nil);
						} else {
							return _Utils_Tuple2(
								s,
								_List_fromArray(
									[
										$author$project$Model$Decline(
										'PAD ' + ($author$project$Ui$Pad$label(p) + ('\'S ' + ($elm$core$String$fromInt(
											$elm$core$List$length(routes)) + ' ROUTES ARE ALL IN USE: UNPATCH ONE FIRST'))))
									]));
						}
					}
				}
			default:
				if (!_v0.a.$) {
					var _v3 = _v0.a;
					var _v4 = _v0.b;
					var from = _v4.a;
					var to = _v4.b;
					return _Utils_Tuple2(
						s,
						A2(
							$elm$core$Maybe$withDefault,
							_List_Nil,
							A2(
								$elm$core$Maybe$map,
								function (c) {
									return _List_fromArray(
										[
											A2($author$project$Model$EditRoute, c, $author$project$Protocol$RouteOff)
										]);
								},
								A3($author$project$View$EnginePage$partCell, m, from, to))));
				} else {
					var p = _v0.a.a;
					var _v7 = _v0.b;
					var from = _v7.a;
					var to = _v7.b;
					return _Utils_Tuple2(
						A3(
							$elm$core$List$foldl,
							function (r) {
								return A2(
									$author$project$View$EnginePage$want,
									r.aC.cR,
									$author$project$Ui$Control$Number(0));
							},
							s,
							A2(
								$elm$core$List$filter,
								function (r) {
									return r.a8 && (_Utils_eq(
										r.c3,
										$elm$core$Maybe$Just(from)) && _Utils_eq(
										r.dK,
										$elm$core$Maybe$Just(to)));
								},
								A2($author$project$View$EnginePage$routesNow, m, p))),
						_List_Nil);
				}
		}
	});
var $author$project$View$EnginePage$bayKey = function (id) {
	if (!id.$) {
		return 'MOD';
	} else {
		var p = id.a;
		return 'PAD' + $elm$core$String$fromInt(
			$author$project$Ui$Pad$number(p));
	}
};
var $author$project$Ui$PatchBay$Bay = $elm$core$Basics$identity;
var $author$project$Ui$PatchBay$PatchView = 0;
var $author$project$Ui$PatchBay$init = {aR: $elm$core$Maybe$Nothing, gE: 0};
var $author$project$View$EnginePage$bayOf = F2(
	function (id, s) {
		return A2(
			$elm$core$Maybe$withDefault,
			$author$project$Ui$PatchBay$init,
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$second,
				A2(
					$elm$core$Dict$get,
					$author$project$View$EnginePage$bayKey(id),
					s.a_)));
	});
var $author$project$Protocol$Name = function (a) {
	return {$: 1, a: a};
};
var $author$project$View$EnginePage$defaultWord = $author$project$Protocol$Name('default');
var $author$project$View$EnginePage$defaultsHeard = F2(
	function (model, state) {
		var _v0 = state.H;
		if (!_v0.$) {
			var asked = _v0.a;
			var unsent = function (ask) {
				return !_Utils_eq(
					A2($author$project$Ui$Control$wanted, ask.bN.cQ, state.af),
					$elm$core$Maybe$Nothing);
			};
			var refusedWord = function (ask) {
				var _v1 = A2($author$project$Model$refusal, ask.bN.cQ, model);
				if (!_v1.$) {
					var why = _v1.a;
					return (!unsent(ask)) && (A2($elm$core$String$startsWith, 'takes ', why) && (!_Utils_eq(
						$elm$core$Maybe$Just(why),
						ask.dD)));
				} else {
					return false;
				}
			};
			var open = function (ask) {
				return unsent(ask) || (!_Utils_eq(
					A2($author$project$Model$pending, ask.bN.cQ, model),
					$elm$core$Maybe$Nothing));
			};
			return A2($elm$core$List$any, refusedWord, asked) ? A3(
				$elm$core$List$foldl,
				function (ask) {
					return $author$project$View$EnginePage$described(ask.bN);
				},
				_Utils_update(
					state,
					{
						H: $author$project$View$EnginePage$DescribedDefault(model.fG)
					}),
				asked) : _Utils_update(
				state,
				{
					H: $author$project$View$EnginePage$UnitDefault(
						A2($elm$core$List$filter, open, asked))
				});
		} else {
			return state;
		}
	});
var $author$project$Ui$Control$flush = function (_v0) {
	var d = _v0;
	return _Utils_Tuple2(
		A2(
			$elm$core$List$map,
			$elm$core$Tuple$second,
			A2(
				$elm$core$List$sortBy,
				$elm$core$Tuple$first,
				$elm$core$Dict$values(d.aX))),
		$author$project$Ui$Control$empty);
};
var $author$project$View$EnginePage$mainTakes = function (state) {
	return _Utils_Tuple3(state, _List_Nil, $elm$core$Maybe$Nothing);
};
var $author$project$Ui$Control$Pick = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Ui$Menu$Showing = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Menu$update = function (msg) {
	switch (msg.$) {
		case 0:
			var a = msg.a;
			return _Utils_Tuple2(
				$author$project$Ui$Menu$Showing(a),
				$elm$core$Maybe$Nothing);
		case 1:
			return _Utils_Tuple2($author$project$Ui$Menu$Shut, $elm$core$Maybe$Nothing);
		default:
			var a = msg.a;
			var i = msg.b;
			return _Utils_Tuple2(
				$author$project$Ui$Menu$Shut,
				$elm$core$Maybe$Just(
					A2($author$project$Ui$Control$Pick, a, i)));
	}
};
var $author$project$Ui$Page$NoEffect = {$: 0};
var $author$project$Ui$Page$StoreTheme = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Chip$label = function (c) {
	switch (c) {
		case 0:
			return 'ALGORITHM';
		case 1:
			return 'PITCH';
		case 2:
			return 'OPERATORS';
		case 3:
			return 'OSCILLATORS';
		case 4:
			return 'RESONATOR';
		case 5:
			return 'TAPE';
		case 6:
			return 'FILTER';
		case 7:
			return 'FX';
		case 8:
			return 'AMP';
		case 9:
			return 'ENVELOPES';
		case 10:
			return 'LFOS';
		case 11:
			return 'MOD';
		case 12:
			return 'KIT';
		case 13:
			return 'OUT';
		case 14:
			return 'PAD';
		case 15:
			return 'OTHER';
		case 16:
			return 'UNIT';
		case 17:
			return 'CONTROLS';
		case 18:
			return 'CHOICES';
		case 19:
			return 'SCREENS';
		default:
			return 'FOLDING';
	}
};
var $author$project$Ui$Chip$toggle = F2(
	function (c, _v0) {
		var s = _v0;
		return A2(
			$elm$core$Set$member,
			$author$project$Ui$Chip$label(c),
			s) ? A2(
			$elm$core$Set$remove,
			$author$project$Ui$Chip$label(c),
			s) : A2(
			$elm$core$Set$insert,
			$author$project$Ui$Chip$label(c),
			s);
	});
var $elm$core$Dict$diff = F2(
	function (t1, t2) {
		return A3(
			$elm$core$Dict$foldl,
			F3(
				function (k, v, t) {
					return A2($elm$core$Dict$remove, k, t);
				}),
			t1,
			t2);
	});
var $elm$core$Set$diff = F2(
	function (_v0, _v1) {
		var dict1 = _v0;
		var dict2 = _v1;
		return A2($elm$core$Dict$diff, dict1, dict2);
	});
var $elm$core$Set$fromList = function (list) {
	return A3($elm$core$List$foldl, $elm$core$Set$insert, $elm$core$Set$empty, list);
};
var $author$project$Ui$Module$idKey = function (_v0) {
	var c = _v0.a;
	var t = _v0.b;
	return $author$project$Ui$Chip$label(c) + ('/' + t);
};
var $elm$core$Set$union = F2(
	function (_v0, _v1) {
		var dict1 = _v0;
		var dict2 = _v1;
		return A2($elm$core$Dict$union, dict1, dict2);
	});
var $author$project$Ui$Module$update = F2(
	function (_v0, _v1) {
		var ids = _v0.a;
		var fold = _v0.b;
		var s = _v1;
		var keys = $elm$core$Set$fromList(
			A2($elm$core$List$map, $author$project$Ui$Module$idKey, ids));
		if (fold === 1) {
			return A2($elm$core$Set$union, keys, s);
		} else {
			return A2($elm$core$Set$diff, s, keys);
		}
	});
var $author$project$Ui$Page$update = F2(
	function (msg, _v0) {
		var s = _v0;
		switch (msg.$) {
			case 0:
				var t = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						s,
						{bj: t}),
					$author$project$Ui$Page$StoreTheme(t));
			case 1:
				var chip = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						s,
						{
							a4: A2($author$project$Ui$Chip$toggle, chip, s.a4)
						}),
					$author$project$Ui$Page$NoEffect);
			default:
				var m = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						s,
						{
							cl: A2($author$project$Ui$Module$update, m, s.cl)
						}),
					$author$project$Ui$Page$NoEffect);
		}
	});
var $author$project$Ui$PatchBay$Handed = function (a) {
	return {$: 2, a: a};
};
var $author$project$Ui$PatchBay$Patched = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Ui$PatchBay$Unpatched = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Ui$PatchBay$update = F2(
	function (msg, _v0) {
		var b = _v0;
		switch (msg.$) {
			case 0:
				var v = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						b,
						{gE: v}),
					_List_Nil);
			case 1:
				var s = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						b,
						{
							aR: $elm$core$Maybe$Just(s)
						}),
					_List_Nil);
			case 2:
				var d = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						b,
						{aR: $elm$core$Maybe$Nothing}),
					function () {
						var _v2 = b.aR;
						if (!_v2.$) {
							var s = _v2.a;
							return _List_fromArray(
								[
									A2($author$project$Ui$PatchBay$Patched, s, d)
								]);
						} else {
							return _List_Nil;
						}
					}());
			case 3:
				return _Utils_Tuple2(
					_Utils_update(
						b,
						{aR: $elm$core$Maybe$Nothing}),
					_List_Nil);
			case 4:
				var s = msg.a;
				var d = msg.b;
				return _Utils_Tuple2(
					b,
					_List_fromArray(
						[
							A2($author$project$Ui$PatchBay$Patched, s, d)
						]));
			case 5:
				var s = msg.a;
				var d = msg.b;
				return _Utils_Tuple2(
					b,
					_List_fromArray(
						[
							A2($author$project$Ui$PatchBay$Unpatched, s, d)
						]));
			default:
				var m = msg.a;
				return _Utils_Tuple2(
					b,
					_List_fromArray(
						[
							$author$project$Ui$PatchBay$Handed(m)
						]));
		}
	});
var $author$project$View$EnginePage$update = F3(
	function (msg, m, s0) {
		var s = A2($author$project$View$EnginePage$follow, m, s0);
		switch (msg.$) {
			case 0:
				var h = msg.a;
				return function (_v1) {
					var st = _v1.a;
					var asks = _v1.b;
					return _Utils_Tuple3(st, asks, $elm$core$Maybe$Nothing);
				}(
					A3($author$project$View$EnginePage$hand, m, h, s));
			case 1:
				var mm = msg.a;
				var _v2 = $author$project$Ui$Menu$update(mm);
				var menu = _v2.a;
				var picked = _v2.b;
				var shut = _Utils_update(
					s,
					{bF: menu});
				return function (_v3) {
					var st = _v3.a;
					var asks = _v3.b;
					return _Utils_Tuple3(st, asks, $elm$core$Maybe$Nothing);
				}(
					A2(
						$elm$core$Maybe$withDefault,
						_Utils_Tuple2(shut, _List_Nil),
						A2(
							$elm$core$Maybe$map,
							function (h) {
								return A3($author$project$View$EnginePage$hand, m, h, shut);
							},
							picked)));
			case 2:
				var pm = msg.a;
				var _v4 = A2($author$project$Ui$Page$update, pm, s.bM);
				var page = _v4.a;
				var effect = _v4.b;
				return _Utils_Tuple3(
					_Utils_update(
						s,
						{bM: page}),
					_List_Nil,
					function () {
						if (effect.$ === 1) {
							var t = effect.a;
							return $elm$core$Maybe$Just(t);
						} else {
							return $elm$core$Maybe$Nothing;
						}
					}());
			case 3:
				var id = msg.a;
				var bm = msg.b;
				var _v6 = A2(
					$author$project$Ui$PatchBay$update,
					bm,
					A2($author$project$View$EnginePage$bayOf, id, s));
				var bay = _v6.a;
				var effects = _v6.b;
				return function (_v8) {
					var st = _v8.a;
					var asks = _v8.b;
					return _Utils_Tuple3(st, asks, $elm$core$Maybe$Nothing);
				}(
					A3(
						$elm$core$List$foldl,
						F2(
							function (e, _v7) {
								var st = _v7.a;
								var asks = _v7.b;
								return A2(
									$elm$core$Tuple$mapSecond,
									$elm$core$Basics$append(asks),
									A4($author$project$View$EnginePage$bayEffect, m, id, e, st));
							}),
						_Utils_Tuple2(
							_Utils_update(
								s,
								{
									a_: A3(
										$elm$core$Dict$insert,
										$author$project$View$EnginePage$bayKey(id),
										_Utils_Tuple2(id, bay),
										s.a_)
								}),
							_List_Nil),
						effects));
			case 4:
				var t = msg.a;
				return _Utils_Tuple3(
					_Utils_update(
						s,
						{b_: t}),
					_List_Nil,
					$elm$core$Maybe$Nothing);
			case 5:
				var heard = A2($author$project$View$EnginePage$defaultsHeard, m, s);
				var _v9 = $author$project$Ui$Control$flush(heard.af);
				var wants = _v9.a;
				var rest = _v9.b;
				return _Utils_Tuple3(
					_Utils_update(
						heard,
						{ak: $elm$core$Dict$empty, af: rest}),
					_Utils_ap(
						A2(
							$elm$core$List$map,
							function (_v10) {
								var a = _v10.a;
								var w = _v10.b;
								switch (w.$) {
									case 0:
										var v = w.a;
										return A2(
											$author$project$Model$Edit,
											a,
											$author$project$Protocol$Num(v));
									case 1:
										var i = w.a;
										return A2($author$project$Model$Pick, a, i);
									default:
										return A2($author$project$Model$Edit, a, $author$project$View$EnginePage$defaultWord);
								}
							},
							wants),
						A2(
							$elm$core$List$filterMap,
							function (_v12) {
								var c = _v12.a;
								var n = _v12.b;
								return A2(
									$elm$core$Maybe$map,
									A2(
										$elm$core$Basics$composeL,
										$author$project$Model$EditRoute(c),
										$author$project$Protocol$RouteAmount),
									$author$project$Protocol$amount(n));
							},
							$elm$core$Dict$values(s.ak))),
					$elm$core$Maybe$Nothing);
			case 6:
				var um = msg.a;
				return _Utils_Tuple3(
					s,
					_List_fromArray(
						[um]),
					$elm$core$Maybe$Nothing);
			case 7:
				var v = msg.a;
				return _Utils_Tuple3(
					_Utils_update(
						s,
						{aT: v}),
					_List_Nil,
					$elm$core$Maybe$Nothing);
			case 8:
				var p = msg.a;
				return _Utils_Tuple3(
					_Utils_update(
						s,
						{aT: 0}),
					_List_fromArray(
						[
							$author$project$Model$FollowPart(p)
						]),
					$elm$core$Maybe$Nothing);
			case 9:
				var k = msg.a;
				return _Utils_Tuple3(
					_Utils_update(
						s,
						{
							bA: $elm$core$Maybe$Just(k)
						}),
					_List_Nil,
					$elm$core$Maybe$Nothing);
			case 10:
				return $author$project$View$EnginePage$mainTakes(s0);
			case 11:
				return $author$project$View$EnginePage$mainTakes(s0);
			default:
				return $author$project$View$EnginePage$mainTakes(s0);
		}
	});
var $author$project$Main$update = F2(
	function (msg, app) {
		update:
		while (true) {
			switch (msg.$) {
				case 0:
					var m = msg.a;
					var _v1 = A2($author$project$Model$update, m, app.U);
					var unit = _v1.a;
					var cmd = _v1.b;
					var _v2 = A2($author$project$Main$asking, unit, app.R);
					var offer = _v2.a;
					var ask = _v2.b;
					return _Utils_Tuple2(
						_Utils_update(
							app,
							{
								R: offer,
								bM: A2($author$project$View$EnginePage$follow, unit, app.bM),
								U: unit
							}),
						$elm$core$Platform$Cmd$batch(
							_List_fromArray(
								[
									A2($elm$core$Platform$Cmd$map, $author$project$Main$Unit, cmd),
									ask
								])));
				case 4:
					var latest = msg.a;
					var _v3 = _Utils_Tuple2(app.R, latest);
					switch (_v3.a.$) {
						case 1:
							if (!_v3.b.$) {
								var have = _v3.a.a;
								var version = _v3.b.a;
								return (!A2($author$project$Update$Read$offerFor, have, version)) ? _Utils_Tuple2(
									_Utils_update(
										app,
										{
											R: $author$project$Main$Offered(
												{ec: have, em: version})
										}),
									$elm$core$Platform$Cmd$none) : _Utils_Tuple2(
									_Utils_update(
										app,
										{R: $author$project$Main$Settled}),
									$elm$core$Platform$Cmd$none);
							} else {
								var _v4 = _v3.b;
								return _Utils_Tuple2(
									_Utils_update(
										app,
										{R: $author$project$Main$Settled}),
									$elm$core$Platform$Cmd$none);
							}
						case 0:
							var _v5 = _v3.a;
							return _Utils_Tuple2(app, $elm$core$Platform$Cmd$none);
						case 2:
							return _Utils_Tuple2(app, $elm$core$Platform$Cmd$none);
						default:
							var _v6 = _v3.a;
							return _Utils_Tuple2(app, $elm$core$Platform$Cmd$none);
					}
				case 5:
					return _Utils_Tuple2(
						_Utils_update(
							app,
							{R: $author$project$Main$Settled}),
						$elm$core$Platform$Cmd$none);
				case 6:
					var $temp$msg = $author$project$Main$Page($author$project$View$EnginePage$OpenUpdate),
						$temp$app = _Utils_update(
						app,
						{R: $author$project$Main$Settled});
					msg = $temp$msg;
					app = $temp$app;
					continue update;
				case 7:
					return _Utils_Tuple2(app, $elm$core$Platform$Cmd$none);
				case 1:
					switch (msg.a.$) {
						case 10:
							var _v7 = msg.a;
							return A2(
								$author$project$Main$opening,
								app,
								A2($elm$core$Tuple$mapFirst, $author$project$Main$UpdatePanel, $author$project$Update$begin));
						case 12:
							var _v8 = msg.a;
							return A2(
								$author$project$Main$opening,
								app,
								A3(
									$elm$core$Tuple$mapBoth,
									$author$project$Main$TapePanel,
									$elm$core$Platform$Cmd$map($author$project$Main$Taping),
									$author$project$Tape$begin));
						case 11:
							var _v9 = msg.a;
							return A2(
								$author$project$Main$opening,
								app,
								A2($elm$core$Tuple$mapFirst, $author$project$Main$UpdatePanel, $author$project$Update$beginStuck));
						default:
							var m = msg.a;
							var _v10 = A3($author$project$View$EnginePage$update, m, app.U, app.bM);
							var page = _v10.a;
							var asks = _v10.b;
							var store = _v10.c;
							var _v11 = A2($author$project$Model$updateAll, asks, app.U);
							var unit = _v11.a;
							var cmd = _v11.b;
							return _Utils_Tuple2(
								_Utils_update(
									app,
									{
										bM: A2($author$project$View$EnginePage$follow, unit, page),
										U: unit
									}),
								$elm$core$Platform$Cmd$batch(
									_List_fromArray(
										[
											A2(
											$elm$core$Maybe$withDefault,
											$elm$core$Platform$Cmd$none,
											A2(
												$elm$core$Maybe$map,
												A2($elm$core$Basics$composeR, $author$project$Ui$Tokens$name, $author$project$Main$storeTheme),
												store)),
											A2($elm$core$Platform$Cmd$map, $author$project$Main$Unit, cmd)
										])));
					}
				case 2:
					var um = msg.a;
					var _v12 = app.ab;
					switch (_v12.$) {
						case 1:
							var updating = _v12.a;
							var _v13 = A2($author$project$Update$update, um, updating);
							var next = _v13.a;
							var cmd = _v13.b;
							var link = _v13.c;
							return A4(
								$author$project$Main$closing,
								app,
								$author$project$Main$UpdatePanel(next),
								A2($elm$core$Platform$Cmd$map, $author$project$Main$Updating, cmd),
								link);
						case 2:
							return _Utils_Tuple2(app, $elm$core$Platform$Cmd$none);
						default:
							return _Utils_Tuple2(app, $elm$core$Platform$Cmd$none);
					}
				default:
					var tm = msg.a;
					var _v14 = app.ab;
					switch (_v14.$) {
						case 2:
							var taping = _v14.a;
							var _v15 = A2($author$project$Tape$update, tm, taping);
							var next = _v15.a;
							var cmd = _v15.b;
							var link = _v15.c;
							return A4(
								$author$project$Main$closing,
								app,
								$author$project$Main$TapePanel(next),
								A2($elm$core$Platform$Cmd$map, $author$project$Main$Taping, cmd),
								link);
						case 1:
							return _Utils_Tuple2(app, $elm$core$Platform$Cmd$none);
						default:
							return _Utils_Tuple2(app, $elm$core$Platform$Cmd$none);
					}
			}
		}
	});
var $author$project$Main$NotNow = {$: 5};
var $author$project$View$EnginePage$PageMsg = function (a) {
	return {$: 2, a: a};
};
var $author$project$Main$UpdateNow = {$: 6};
var $elm$html$Html$button = _VirtualDom_node('button');
var $elm$html$Html$Attributes$stringProperty = F2(
	function (key, string) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$string(string));
	});
var $elm$html$Html$Attributes$class = $elm$html$Html$Attributes$stringProperty('className');
var $elm$html$Html$div = _VirtualDom_node('div');
var $elm$virtual_dom$VirtualDom$map = _VirtualDom_map;
var $elm$html$Html$map = $elm$virtual_dom$VirtualDom$map;
var $author$project$Main$number = function (version) {
	return A2(
		$elm$core$Maybe$withDefault,
		version,
		$elm$core$List$head(
			$elm$core$String$words(
				A3($elm$core$String$replace, '-', ' ', version))));
};
var $elm$virtual_dom$VirtualDom$Normal = function (a) {
	return {$: 0, a: a};
};
var $elm$virtual_dom$VirtualDom$on = _VirtualDom_on;
var $elm$html$Html$Events$on = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$Normal(decoder));
	});
var $elm$html$Html$Events$onClick = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'click',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$html$Html$p = _VirtualDom_node('p');
var $elm$virtual_dom$VirtualDom$text = _VirtualDom_text;
var $elm$html$Html$text = $elm$virtual_dom$VirtualDom$text;
var $author$project$Tape$Types$Hand = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Page$Linked = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Chip$Unit = 16;
var $author$project$Tape$Types$Choose = {$: 0};
var $author$project$Tape$Types$Close = {$: 13};
var $author$project$Tape$View$btn = F2(
	function (caption, msg) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('hbtn'),
					$elm$html$Html$Events$onClick(msg)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(caption)
				]));
	});
var $author$project$Tape$View$buttons = $elm$html$Html$div(
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class('connect')
		]));
var $author$project$Tape$Types$SetCycle = function (a) {
	return {$: 6, a: a};
};
var $author$project$Tape$Types$SetEnd = function (a) {
	return {$: 3, a: a};
};
var $author$project$Tape$Types$SetFrames = function (a) {
	return {$: 7, a: a};
};
var $author$project$Tape$Types$SetName = function (a) {
	return {$: 4, a: a};
};
var $author$project$Tape$Types$SetRate = function (a) {
	return {$: 1, a: a};
};
var $author$project$Tape$Types$SetShape = function (a) {
	return {$: 5, a: a};
};
var $author$project$Tape$Types$SetStart = function (a) {
	return {$: 2, a: a};
};
var $author$project$Tape$Types$SetTop = function (a) {
	return {$: 8, a: a};
};
var $author$project$Tape$Settings$Top1024 = 1;
var $author$project$Tape$Settings$K48 = 0;
var $author$project$Tape$Settings$K12 = 4;
var $author$project$Tape$Settings$K16 = 3;
var $author$project$Tape$Settings$K32 = 1;
var $author$project$Tape$Settings$K8 = 5;
var $author$project$Tape$Settings$nextRate = function (rate) {
	switch (rate) {
		case 0:
			return $elm$core$Maybe$Just(1);
		case 1:
			return $elm$core$Maybe$Just(2);
		case 2:
			return $elm$core$Maybe$Just(3);
		case 3:
			return $elm$core$Maybe$Just(4);
		case 4:
			return $elm$core$Maybe$Just(5);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Tape$Settings$allRates = function () {
	var walk = F2(
		function (rate, acc) {
			walk:
			while (true) {
				var _v0 = $author$project$Tape$Settings$nextRate(rate);
				if (!_v0.$) {
					var next = _v0.a;
					var $temp$rate = next,
						$temp$acc = A2($elm$core$List$cons, rate, acc);
					rate = $temp$rate;
					acc = $temp$acc;
					continue walk;
				} else {
					return $elm$core$List$reverse(
						A2($elm$core$List$cons, rate, acc));
				}
			}
		});
	return A2(walk, 0, _List_Nil);
}();
var $elm$virtual_dom$VirtualDom$attribute = F2(
	function (key, value) {
		return A2(
			_VirtualDom_attribute,
			_VirtualDom_noOnOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlUri(value));
	});
var $elm$html$Html$Attributes$attribute = $elm$virtual_dom$VirtualDom$attribute;
var $elm$html$Html$input = _VirtualDom_node('input');
var $elm$html$Html$label = _VirtualDom_node('label');
var $elm$html$Html$Events$alwaysStop = function (x) {
	return _Utils_Tuple2(x, true);
};
var $elm$virtual_dom$VirtualDom$MayStopPropagation = function (a) {
	return {$: 1, a: a};
};
var $elm$html$Html$Events$stopPropagationOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayStopPropagation(decoder));
	});
var $elm$json$Json$Decode$at = F2(
	function (fields, decoder) {
		return A3($elm$core$List$foldr, $elm$json$Json$Decode$field, decoder, fields);
	});
var $elm$html$Html$Events$targetValue = A2(
	$elm$json$Json$Decode$at,
	_List_fromArray(
		['target', 'value']),
	$elm$json$Json$Decode$string);
var $elm$html$Html$Events$onInput = function (tagger) {
	return A2(
		$elm$html$Html$Events$stopPropagationOn,
		'input',
		A2(
			$elm$json$Json$Decode$map,
			$elm$html$Html$Events$alwaysStop,
			A2($elm$json$Json$Decode$map, tagger, $elm$html$Html$Events$targetValue)));
};
var $elm$html$Html$span = _VirtualDom_node('span');
var $elm$html$Html$Attributes$type_ = $elm$html$Html$Attributes$stringProperty('type');
var $elm$html$Html$Attributes$value = $elm$html$Html$Attributes$stringProperty('value');
var $author$project$Tape$View$field = F5(
	function (key, name, typed, toMsg, extra) {
		return A2(
			$elm$html$Html$label,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('uline')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('k')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(key)
						])),
					A2(
					$elm$html$Html$input,
					_Utils_ap(
						_List_fromArray(
							[
								$elm$html$Html$Attributes$type_('text'),
								$elm$html$Html$Attributes$class('tfield'),
								A2($elm$html$Html$Attributes$attribute, 'data-tape', name),
								$elm$html$Html$Attributes$value(typed),
								$elm$html$Html$Events$onInput(toMsg)
							]),
						extra),
					_List_Nil)
				]));
	});
var $elm$html$Html$Attributes$maxlength = function (n) {
	return A2(
		_VirtualDom_attribute,
		'maxlength',
		$elm$core$String$fromInt(n));
};
var $elm$html$Html$option = _VirtualDom_node('option');
var $author$project$Ui$Control$ariaChecked = function (on) {
	return A2(
		$elm$html$Html$Attributes$attribute,
		'aria-checked',
		on ? 'true' : 'false');
};
var $author$project$Ui$Control$ariaLabel = $elm$html$Html$Attributes$attribute('aria-label');
var $author$project$Ui$Control$ariaRole = $elm$html$Html$Attributes$attribute('role');
var $elm$html$Html$Attributes$classList = function (classes) {
	return $elm$html$Html$Attributes$class(
		A2(
			$elm$core$String$join,
			' ',
			A2(
				$elm$core$List$map,
				$elm$core$Tuple$first,
				A2($elm$core$List$filter, $elm$core$Tuple$second, classes))));
};
var $author$project$Tape$View$picks = F2(
	function (key, options) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('uline')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('k')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(key)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('words'),
							$author$project$Ui$Control$ariaRole('radiogroup'),
							$author$project$Ui$Control$ariaLabel(key)
						]),
					A2(
						$elm$core$List$map,
						function (_v0) {
							var caption = _v0.a;
							var msg = _v0.b;
							var chosen = _v0.c;
							return A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$classList(
										_List_fromArray(
											[
												_Utils_Tuple2('on', chosen)
											])),
										$author$project$Ui$Control$ariaRole('radio'),
										$author$project$Ui$Control$ariaChecked(chosen),
										$elm$html$Html$Events$onClick(msg)
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(caption)
									]));
						},
						options))
				]));
	});
var $author$project$Tape$Settings$rateLabel = function (rate) {
	return $elm$core$String$fromInt(
		($author$project$Tape$Settings$rateHz(rate) / 1000) | 0) + ' kHz';
};
var $author$project$Tape$View$say = function (line) {
	return A2(
		$elm$html$Html$p,
		_List_Nil,
		_List_fromArray(
			[
				$elm$html$Html$text(line)
			]));
};
var $elm$html$Html$select = _VirtualDom_node('select');
var $elm$html$Html$Attributes$boolProperty = F2(
	function (key, bool) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$bool(bool));
	});
var $elm$html$Html$Attributes$selected = $elm$html$Html$Attributes$boolProperty('selected');
var $author$project$Tape$View$choices = function (held) {
	var settings = held.bU;
	var shapeIs = function (wanted) {
		var _v3 = _Utils_Tuple2(settings.fK, wanted);
		if (!_v3.a.$) {
			if (!_v3.b) {
				var _v4 = _v3.a;
				var _v5 = _v3.b;
				return true;
			} else {
				var _v7 = _v3.a;
				var _v8 = _v3.b;
				return false;
			}
		} else {
			if (_v3.b === 1) {
				var _v6 = _v3.b;
				return true;
			} else {
				var _v9 = _v3.b;
				return false;
			}
		}
	};
	var kind = A2(
		$author$project$Tape$View$picks,
		'KIND',
		_List_fromArray(
			[
				_Utils_Tuple3(
				'SAMPLE',
				$author$project$Tape$Types$SetShape(0),
				shapeIs(0)),
				_Utils_Tuple3(
				'WAVETABLE',
				$author$project$Tape$Types$SetShape(1),
				shapeIs(1))
			]));
	var issue = function () {
		var _v2 = A2($author$project$Tape$Settings$args, held.e$, settings);
		if (!_v2.$) {
			return _List_Nil;
		} else {
			var why = _v2.a;
			return _List_fromArray(
				[
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('tissue')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(why)
						]))
				]);
		}
	}();
	var form = function () {
		var _v1 = settings.fK;
		if (!_v1.$) {
			return _List_fromArray(
				[
					A2(
					$author$project$Tape$View$picks,
					'RATE',
					A2(
						$elm$core$List$map,
						function (rate) {
							return _Utils_Tuple3(
								$author$project$Tape$Settings$rateLabel(rate),
								$author$project$Tape$Types$SetRate(rate),
								_Utils_eq(rate, settings.eK));
						},
						$author$project$Tape$Settings$allRates)),
					$author$project$Tape$View$say(
					'At ' + ($author$project$Tape$Settings$rateLabel(settings.eK) + (' a source holds up to about ' + ($elm$core$String$fromInt(
						$elm$core$Basics$floor(
							A2($author$project$Tape$Settings$maxSeconds, 1048576, settings.eK))) + ' s: a lower rate holds longer, and sounds darker (S950-style).'))))
				]);
		} else {
			var table = _v1.a;
			return _List_fromArray(
				[
					$author$project$Tape$View$say('A wavetable for the WAVE machine: the WAV cut into single-cycle frames of CYCLE samples each (from across the take when it holds more), each frame band-limited at every octave.'),
					A5(
					$author$project$Tape$View$field,
					'CYCLE',
					'cycle',
					table.dZ,
					$author$project$Tape$Types$SetCycle,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$maxlength(5)
						])),
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('uline')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('k')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('FRAMES')
								])),
							A2(
							$elm$html$Html$select,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('tfield'),
									A2($elm$html$Html$Attributes$attribute, 'data-tape', 'frames'),
									$elm$html$Html$Events$onInput($author$project$Tape$Types$SetFrames)
								]),
							A2(
								$elm$core$List$map,
								function (frames) {
									return A2(
										$elm$html$Html$option,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$value(
												$elm$core$String$fromInt(frames)),
												$elm$html$Html$Attributes$selected(
												_Utils_eq(frames, table.d7))
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(
												$elm$core$String$fromInt(frames))
											]));
								},
								A2($elm$core$List$range, 1, 32)))
						])),
					A2(
					$author$project$Tape$View$picks,
					'TOP',
					_List_fromArray(
						[
							_Utils_Tuple3(
							'512',
							$author$project$Tape$Types$SetTop(0),
							!table.gA),
							_Utils_Tuple3(
							'1024',
							$author$project$Tape$Types$SetTop(1),
							table.gA === 1)
						]))
				]);
		}
	}();
	var _v0 = held.gF;
	switch (_v0.$) {
		case 4:
			return _List_Nil;
		case 0:
			return A2(
				$elm$core$List$cons,
				kind,
				_Utils_ap(
					form,
					_Utils_ap(
						_List_fromArray(
							[
								A5(
								$author$project$Tape$View$field,
								'START (S)',
								'start',
								settings.dE,
								$author$project$Tape$Types$SetStart,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(10)
									])),
								A5(
								$author$project$Tape$View$field,
								'END (S)',
								'end',
								settings.c2,
								$author$project$Tape$Types$SetEnd,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(10)
									])),
								A5(
								$author$project$Tape$View$field,
								'NAME',
								'name',
								settings.a6,
								$author$project$Tape$Types$SetName,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(16)
									]))
							]),
						issue)));
		case 1:
			return A2(
				$elm$core$List$cons,
				kind,
				_Utils_ap(
					form,
					_Utils_ap(
						_List_fromArray(
							[
								A5(
								$author$project$Tape$View$field,
								'START (S)',
								'start',
								settings.dE,
								$author$project$Tape$Types$SetStart,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(10)
									])),
								A5(
								$author$project$Tape$View$field,
								'END (S)',
								'end',
								settings.c2,
								$author$project$Tape$Types$SetEnd,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(10)
									])),
								A5(
								$author$project$Tape$View$field,
								'NAME',
								'name',
								settings.a6,
								$author$project$Tape$Types$SetName,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(16)
									]))
							]),
						issue)));
		case 2:
			return A2(
				$elm$core$List$cons,
				kind,
				_Utils_ap(
					form,
					_Utils_ap(
						_List_fromArray(
							[
								A5(
								$author$project$Tape$View$field,
								'START (S)',
								'start',
								settings.dE,
								$author$project$Tape$Types$SetStart,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(10)
									])),
								A5(
								$author$project$Tape$View$field,
								'END (S)',
								'end',
								settings.c2,
								$author$project$Tape$Types$SetEnd,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(10)
									])),
								A5(
								$author$project$Tape$View$field,
								'NAME',
								'name',
								settings.a6,
								$author$project$Tape$Types$SetName,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(16)
									]))
							]),
						issue)));
		case 3:
			return A2(
				$elm$core$List$cons,
				kind,
				_Utils_ap(
					form,
					_Utils_ap(
						_List_fromArray(
							[
								A5(
								$author$project$Tape$View$field,
								'START (S)',
								'start',
								settings.dE,
								$author$project$Tape$Types$SetStart,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(10)
									])),
								A5(
								$author$project$Tape$View$field,
								'END (S)',
								'end',
								settings.c2,
								$author$project$Tape$Types$SetEnd,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(10)
									])),
								A5(
								$author$project$Tape$View$field,
								'NAME',
								'name',
								settings.a6,
								$author$project$Tape$Types$SetName,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(16)
									]))
							]),
						issue)));
		default:
			return A2(
				$elm$core$List$cons,
				kind,
				_Utils_ap(
					form,
					_Utils_ap(
						_List_fromArray(
							[
								A5(
								$author$project$Tape$View$field,
								'START (S)',
								'start',
								settings.dE,
								$author$project$Tape$Types$SetStart,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(10)
									])),
								A5(
								$author$project$Tape$View$field,
								'END (S)',
								'end',
								settings.c2,
								$author$project$Tape$Types$SetEnd,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(10)
									])),
								A5(
								$author$project$Tape$View$field,
								'NAME',
								'name',
								settings.a6,
								$author$project$Tape$Types$SetName,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$maxlength(16)
									]))
							]),
						issue)));
	}
};
var $author$project$Tape$View$fact = F2(
	function (key, shown) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('uline')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('k')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(key)
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('v')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(shown)
						]))
				]));
	});
var $author$project$Tape$View$problemText = function (refusal) {
	var said = function () {
		var _v0 = refusal.gh;
		switch (_v0.$) {
			case 0:
				return 'Not a WAV the editor reads: it takes PCM (8 to 32-bit) or 32-bit float WAVs.';
			case 1:
				return 'Its sample rate is outside 1 kHz to 768 kHz: not audio the editor reads.';
			case 2:
				return 'Its samples aren\'t audio (NaN, infinite or far past full scale).';
			case 3:
				return 'Too big: the editor reads WAVs up to 64 MiB (about 6 minutes of 44.1 kHz stereo).';
			case 4:
				return 'Nothing to hear: it is empty or silent.';
			case 5:
				return 'Too short to play at this rate: keep more of the take, or a higher rate.';
			case 6:
				return 'It can\'t be converted from its rate.';
			case 7:
				return 'Not one whole cycle of that length fits in the take: a shorter CYCLE, or more of the take.';
			case 8:
				return 'Too big for one copy (the unit takes up to 1 MiB): a lower rate, a shorter piece, or fewer frames.';
			case 9:
				return 'The choices weren\'t taken.';
			case 10:
				return 'START and END aren\'t inside the take.';
			case 11:
				return 'No WAV is held: choose it again.';
			case 12:
				return 'The file\'s name or the choices aren\'t text it reads.';
			case 13:
				return 'The source didn\'t come out whole.';
			case 14:
				return 'A wavetable is cut from a minute of the take at most: a shorter piece (START and END).';
			case 15:
				return 'The converter stopped on this file: it is damaged, or not a WAV.';
			default:
				var status = _v0.a;
				return 'The converter said something this editor doesn\'t know (status ' + ($elm$core$String$fromInt(status) + ').');
		}
	}();
	return (refusal.fu === '') ? said : (said + (' (' + (refusal.fu + ')')));
};
var $author$project$Tape$View$hz = function (rate) {
	return (!A2($elm$core$Basics$modBy, 1000, rate)) ? ($elm$core$String$fromInt((rate / 1000) | 0) + ' kHz') : ($elm$core$String$fromFloat(rate / 1000) + ' kHz');
};
var $author$project$Tape$View$takeFacts = function (take) {
	return A2(
		$elm$html$Html$div,
		_List_Nil,
		_List_fromArray(
			[
				A2($author$project$Tape$View$fact, 'FILE', take.fF),
				A2(
				$author$project$Tape$View$fact,
				'TAKE',
				$author$project$Tape$View$hz(take.eK) + (' · ' + (A2($author$project$Tape$Settings$seconds, take.d7, take.eK) + ' s')))
			]));
};
var $author$project$Tape$Types$Make = {$: 9};
var $author$project$Tape$Types$Play = {$: 10};
var $author$project$Tape$Types$SendIt = {$: 12};
var $author$project$Tape$Types$Stop = {$: 11};
var $elm$html$Html$Attributes$disabled = $elm$html$Html$Attributes$boolProperty('disabled');
var $author$project$Tape$View$btnIf = F3(
	function (enabled, caption, msg) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('hbtn'),
					$elm$html$Html$Events$onClick(msg),
					$elm$html$Html$Attributes$disabled(!enabled)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(caption)
				]));
	});
var $author$project$Tape$Step$chunks = function (bytes) {
	return A2($elm$core$Basics$max, 1, (((bytes + $author$project$Tape$Step$chunkBytes) - 1) / $author$project$Tape$Step$chunkBytes) | 0);
};
var $elm$virtual_dom$VirtualDom$style = _VirtualDom_style;
var $elm$html$Html$Attributes$style = $elm$virtual_dom$VirtualDom$style;
var $author$project$Tape$View$copying = F2(
	function (source, send) {
		var words = function () {
			switch (send.$) {
				case 0:
					return 'Asking the unit…';
				case 1:
					var index = send.a;
					return 'Copying part ' + ($elm$core$String$fromInt(index + 1) + (' of ' + ($elm$core$String$fromInt(
						$author$project$Tape$Step$chunks(source.dU)) + '…')));
				default:
					return 'The unit is reading it back and sealing it…';
			}
		}();
		var done = function () {
			switch (send.$) {
				case 0:
					return 0;
				case 1:
					var index = send.a;
					return index * $author$project$Tape$Step$chunkBytes;
				default:
					return source.dU;
			}
		}();
		var percent = ((done * 100) / A2($elm$core$Basics$max, 1, source.dU)) | 0;
		return _List_fromArray(
			[
				$author$project$Tape$View$say(words),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('ubar')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2(
								$elm$html$Html$Attributes$style,
								'width',
								$elm$core$String$fromInt(percent) + '%')
							]),
						_List_Nil)
					]))
			]);
	});
var $author$project$Tape$Reply$sayError = function (error) {
	switch (error.$) {
		case 0:
			return 'the unit takes sources up to 1 MiB';
		case 1:
			return 'the unit timed out waiting for the data';
		case 2:
			return 'the data stalled on the way (no block for 500 ms)';
		case 3:
			return 'the copy was stopped';
		case 4:
			return 'a data line arrived damaged';
		case 5:
			return 'more data arrived than the file\'s size';
		case 6:
			return 'the file arrived damaged (CRC mismatch)';
		case 7:
			return 'a sealed copy of this audio on the card is damaged, and the unit never writes over a sealed file; change the rate or the length to send it as a new source';
		case 8:
			return 'a chunk arrived damaged';
		case 9:
			return 'this firmware can\'t take files over USB';
		case 10:
			return 'this firmware doesn\'t take TAPE sources over USB';
		default:
			var message = error.a;
			return message;
	}
};
var $author$project$Tape$View$failureText = function (failure) {
	switch (failure.$) {
		case 0:
			var error = failure.a;
			return $author$project$Tape$Reply$sayError(error);
		case 1:
			return 'the unit was busy with its card; try again in a moment';
		case 2:
			return 'the unit didn\'t answer in time';
		case 3:
			return 'the link to the unit closed';
		default:
			var line = failure.a;
			return 'the unit said something out of turn (' + (line + ')');
	}
};
var $author$project$Tape$View$kib = function (bytes) {
	var tenths = $elm$core$Basics$round((bytes * 10) / 1024);
	return $elm$core$String$fromInt((tenths / 10) | 0) + ('.' + ($elm$core$String$fromInt(
		A2($elm$core$Basics$modBy, 10, tenths)) + ' KiB'));
};
var $author$project$Tape$View$loadRefusalText = function (why) {
	switch (why) {
		case 0:
			return 'and a neutral TAPE Sound plays it a way that needs it in memory.';
		case 1:
			return 'and a wavetable doesn\'t stream. Fewer frames, or TOP 512, make it smaller.';
		case 2:
			return 'and a zone set doesn\'t stream.';
		case 3:
			return 'and too short past START to stream.';
		default:
			return 'and streaming needs bank 2 open.';
	}
};
var $author$project$Tape$View$memory = function (source) {
	var _v0 = source.fH;
	switch (_v0.$) {
		case 0:
			return 'FITS IN MEMORY: ' + ($author$project$Tape$View$kib(source.fq) + (' of the ' + ($author$project$Tape$View$kib(source.fL) + (' a project of NEW leaves · ' + ($author$project$Tape$View$kib(source.fL - source.fq) + ' left')))));
		case 1:
			return 'STREAMS FROM THE CARD: ' + ($author$project$Tape$View$kib(source.fq) + (', past the ' + ($author$project$Tape$View$kib(source.fL) + ' a project of NEW leaves in memory. WALK streams it forward, LOOP and TRON too; PING, REVERSE, SCRUB, STRETCH and WAVE need it in memory.')));
		default:
			var why = _v0.a;
			return 'WON\'T LOAD: ' + ($author$project$Tape$View$kib(source.fq) + (', past the ' + ($author$project$Tape$View$kib(source.fL) + (' a project of NEW leaves in memory, ' + $author$project$Tape$View$loadRefusalText(why)))));
	}
};
var $author$project$Tape$View$rootName = function (cents) {
	var note = ((cents + 50) / 100) | 0;
	var off = cents - (note * 100);
	var offText = (off > 0) ? (' +' + $elm$core$String$fromInt(off)) : ((off < 0) ? (' ' + $elm$core$String$fromInt(off)) : '');
	var names = _List_fromArray(
		['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']);
	var letter = A2(
		$elm$core$Maybe$withDefault,
		'C',
		$elm$core$List$head(
			A2(
				$elm$core$List$drop,
				A2($elm$core$Basics$modBy, 12, note),
				names)));
	return _Utils_ap(
		letter,
		_Utils_ap(
			$elm$core$String$fromInt(((note / 12) | 0) - 1),
			offText));
};
var $author$project$Tape$View$sourceFacts = function (source) {
	return _List_fromArray(
		[
			A2($author$project$Tape$View$fact, 'NAME', source.a6),
			A2(
			$author$project$Tape$View$fact,
			'FILE',
			$author$project$Tape$Report$remotePath(source.eV)),
			A2(
			$author$project$Tape$View$fact,
			'SIZE',
			$author$project$Tape$View$kib(source.dU) + (' of the ' + ($author$project$Tape$View$kib(source.fZ) + ' a copy takes'))),
			A2(
			$author$project$Tape$View$fact,
			'SOURCE',
			function () {
				var _v0 = source.gp;
				if (!_v0) {
					return A2($author$project$Tape$Settings$seconds, source.d7, source.eK) + (' s at ' + ($author$project$Tape$View$hz(source.eK) + ' · 12-BIT'));
				} else {
					return $elm$core$String$fromInt(source.cW) + ' FRAMES · WAVETABLE · 12-BIT';
				}
			}()),
			A2(
			$author$project$Tape$View$fact,
			'ROOT',
			function () {
				var _v1 = _Utils_Tuple2(source.gp, source.gg);
				if (_v1.a === 1) {
					var _v2 = _v1.a;
					return 'THE NOTE\'S';
				} else {
					if (!_v1.b) {
						var _v3 = _v1.a;
						return $author$project$Tape$View$rootName(source.gn) + ' · UNPITCHED';
					} else {
						var _v4 = _v1.a;
						return $author$project$Tape$View$rootName(source.gn);
					}
				}
			}()),
			A2(
			$author$project$Tape$View$fact,
			'MEMORY',
			$author$project$Tape$View$memory(source))
		]);
};
var $author$project$Tape$View$work = F3(
	function (link, console, held) {
		var unlinked = function () {
			var _v4 = _Utils_Tuple2(link, console);
			if (_v4.a === 1) {
				var _v5 = _v4.a;
				return _List_fromArray(
					[
						$author$project$Tape$View$say('Connect a unit to send it: the editor\'s link is closed.')
					]);
			} else {
				switch (_v4.b.$) {
					case 1:
						var _v6 = _v4.a;
						return _List_fromArray(
							[
								$author$project$Tape$View$say('Waiting for the unit to finish the stopped copy…')
							]);
					case 0:
						var _v7 = _v4.a;
						var _v8 = _v4.b;
						return _List_Nil;
					case 3:
						var _v9 = _v4.a;
						var _v10 = _v4.b;
						return _List_Nil;
					case 2:
						var _v11 = _v4.a;
						return _List_Nil;
					case 4:
						var _v12 = _v4.a;
						var _v13 = _v4.b;
						return _List_Nil;
					default:
						var _v14 = _v4.a;
						var _v15 = _v4.b;
						return _List_fromArray(
							[
								$author$project$Tape$View$say('Waiting for the unit to answer…')
							]);
				}
			}
		}();
		var sendButton = function (caption) {
			return A3(
				$author$project$Tape$View$btnIf,
				(!link) && _Utils_eq(console, $author$project$Tape$Types$Idle),
				caption,
				$author$project$Tape$Types$SendIt);
		};
		var canMake = function () {
			var _v3 = A2($author$project$Tape$Settings$args, held.e$, held.bU);
			if (!_v3.$) {
				return true;
			} else {
				return false;
			}
		}();
		var another = A2($author$project$Tape$View$btn, 'CHOOSE ANOTHER WAV', $author$project$Tape$Types$Choose);
		var _v0 = held.gF;
		switch (_v0.$) {
			case 0:
				return _List_fromArray(
					[
						$author$project$Tape$View$buttons(
						_List_fromArray(
							[
								A3($author$project$Tape$View$btnIf, canMake, 'MAKE THE SOURCE', $author$project$Tape$Types$Make),
								another,
								A2($author$project$Tape$View$btn, 'CLOSE', $author$project$Tape$Types$Close)
							]))
					]);
			case 1:
				return _List_fromArray(
					[
						$author$project$Tape$View$say('Converting…')
					]);
			case 3:
				var refusal = _v0.a;
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$p,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('tissue')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								$author$project$Tape$View$problemText(refusal))
							])),
						$author$project$Tape$View$buttons(
						_List_fromArray(
							[
								A3($author$project$Tape$View$btnIf, canMake, 'MAKE THE SOURCE', $author$project$Tape$Types$Make),
								another,
								A2($author$project$Tape$View$btn, 'CLOSE', $author$project$Tape$Types$Close)
							]))
					]);
			case 2:
				var source = _v0.a;
				var playback = _v0.b;
				return _Utils_ap(
					$author$project$Tape$View$sourceFacts(source),
					_Utils_ap(
						unlinked,
						_List_fromArray(
							[
								$author$project$Tape$View$buttons(
								_List_fromArray(
									[
										function () {
										if (!playback) {
											return A2($author$project$Tape$View$btn, 'PLAY', $author$project$Tape$Types$Play);
										} else {
											return A2($author$project$Tape$View$btn, 'STOP', $author$project$Tape$Types$Stop);
										}
									}(),
										sendButton('SEND TO THE UNIT'),
										another,
										A2($author$project$Tape$View$btn, 'CLOSE', $author$project$Tape$Types$Close)
									]))
							])));
			case 4:
				var source = _v0.a;
				var send = _v0.b;
				return _Utils_ap(
					$author$project$Tape$View$sourceFacts(source),
					A2($author$project$Tape$View$copying, source, send));
			default:
				var source = _v0.a;
				var outcome = _v0.b;
				return _Utils_ap(
					$author$project$Tape$View$sourceFacts(source),
					function () {
						switch (outcome.$) {
							case 0:
								return _List_fromArray(
									[
										$author$project$Tape$View$say(
										'On the card as ' + ($author$project$Tape$Report$remotePath(source.eV) + '. Pick it on TAPE\'s SOURCE.')),
										$author$project$Tape$View$buttons(
										_List_fromArray(
											[
												another,
												A2($author$project$Tape$View$btn, 'CLOSE', $author$project$Tape$Types$Close)
											]))
									]);
							case 1:
								return _List_fromArray(
									[
										$author$project$Tape$View$say(
										'The same audio was already on the card (' + ($author$project$Tape$Report$remotePath(source.eV) + '): nothing was copied. Pick it on TAPE\'s SOURCE.')),
										$author$project$Tape$View$buttons(
										_List_fromArray(
											[
												another,
												A2($author$project$Tape$View$btn, 'CLOSE', $author$project$Tape$Types$Close)
											]))
									]);
							default:
								var failure = outcome.a;
								return A2(
									$elm$core$List$cons,
									A2(
										$elm$html$Html$p,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('tissue')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(
												'Not copied: ' + ($author$project$Tape$View$failureText(failure) + '. Nothing half-written stays on the card.'))
											])),
									_Utils_ap(
										unlinked,
										_List_fromArray(
											[
												$author$project$Tape$View$buttons(
												_List_fromArray(
													[
														sendButton('SEND AGAIN'),
														another,
														A2($author$project$Tape$View$btn, 'CLOSE', $author$project$Tape$Types$Close)
													]))
											])));
						}
					}());
		}
	});
var $author$project$Tape$View$body = F3(
	function (link, console, stage) {
		switch (stage.$) {
			case 0:
				return _List_fromArray(
					[
						$author$project$Tape$View$say('Getting ready…')
					]);
			case 1:
				if (!stage.a.$) {
					var _v1 = stage.a;
					return _List_fromArray(
						[
							$author$project$Tape$View$say('Drop a WAV on this page, or choose one: 16- or 24-bit, mono or stereo (folded to mono), at any common rate. The editor makes it a TAPE source here, with the firmware\'s own converter, and copies it onto the unit\'s card over USB, ready to pick on TAPE\'s SOURCE.'),
							$author$project$Tape$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Tape$View$btn, 'CHOOSE A WAV', $author$project$Tape$Types$Choose),
									A2($author$project$Tape$View$btn, 'CLOSE', $author$project$Tape$Types$Close)
								]))
						]);
				} else {
					var _v2 = stage.a;
					var file = _v2.a;
					var refusal = _v2.b;
					return _List_fromArray(
						[
							A2($author$project$Tape$View$fact, 'FILE', file),
							$author$project$Tape$View$say(
							$author$project$Tape$View$problemText(refusal)),
							$author$project$Tape$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Tape$View$btn, 'CHOOSE ANOTHER WAV', $author$project$Tape$Types$Choose),
									A2($author$project$Tape$View$btn, 'CLOSE', $author$project$Tape$Types$Close)
								]))
						]);
				}
			case 2:
				var file = stage.a;
				return _List_fromArray(
					[
						A2($author$project$Tape$View$fact, 'FILE', file),
						$author$project$Tape$View$say('Reading the WAV…')
					]);
			case 3:
				var held = stage.a;
				return A2(
					$elm$core$List$cons,
					$author$project$Tape$View$takeFacts(held.e$),
					_Utils_ap(
						$author$project$Tape$View$choices(held),
						A3($author$project$Tape$View$work, link, console, held)));
			default:
				return _List_fromArray(
					[
						$author$project$Tape$View$say('Closing…')
					]);
		}
	});
var $author$project$Ui$Module$Config = $elm$core$Basics$identity;
var $author$project$Ui$Module$body = F2(
	function (b, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{cS: b});
	});
var $author$project$Ui$Module$Whole = 1;
var $author$project$Ui$Module$full = function (_v0) {
	var c = _v0;
	return _Utils_update(
		c,
		{dC: 1});
};
var $elm$html$Html$Attributes$id = $elm$html$Html$Attributes$stringProperty('id');
var $author$project$Ui$Page$Config = $elm$core$Basics$identity;
var $author$project$Ui$Page$link = F2(
	function (l, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{f_: l});
	});
var $author$project$Tape$View$meta = function (stage) {
	switch (stage.$) {
		case 0:
			return 'OPENING';
		case 1:
			return 'DROP A WAV';
		case 2:
			return 'READING';
		case 3:
			var held = stage.a;
			var _v1 = held.gF;
			switch (_v1.$) {
				case 0:
					return 'CHOOSE';
				case 1:
					return 'CONVERTING';
				case 2:
					return 'READY TO SEND';
				case 3:
					return 'CAN\'T MAKE IT';
				case 4:
					return 'COPYING';
				default:
					switch (_v1.b.$) {
						case 0:
							var _v2 = _v1.b;
							return 'ON THE CARD';
						case 1:
							var _v3 = _v1.b;
							return 'ON THE CARD';
						default:
							return 'NOT COPIED';
					}
			}
		default:
			return 'CLOSING';
	}
};
var $author$project$Ui$Page$meta = F2(
	function (s, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{dg: s});
	});
var $author$project$Ui$Page$modules = F2(
	function (ms, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{cr: ms});
	});
var $author$project$Ui$Module$Half = 0;
var $author$project$Ui$Module$new = F2(
	function (c, title) {
		return {cS: _List_Nil, cV: c, da: _List_Nil, df: _List_Nil, $7: '', dC: 0, dI: _List_Nil, b1: title};
	});
var $author$project$Ui$Page$Offline = {$: 0};
var $author$project$Ui$Page$new = function (title) {
	return {cS: _List_Nil, f_: $author$project$Ui$Page$Offline, dg: '', cr: _List_Nil, dq: _List_Nil, dH: _List_Nil, b1: title, cK: _List_Nil};
};
var $author$project$Tape$Card$View$say = function (line) {
	return A2(
		$elm$html$Html$p,
		_List_Nil,
		_List_fromArray(
			[
				$elm$html$Html$text(line)
			]));
};
var $author$project$Tape$Card$View$factoryLine = function (factory) {
	switch (factory.$) {
		case 1:
			return _List_Nil;
		case 0:
			return _List_fromArray(
				[
					$author$project$Tape$Card$View$say('Reading the factory set\'s list…')
				]);
		default:
			var why = factory.a;
			return _List_fromArray(
				[
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('tissue')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('The editor couldn\'t read which sources are the factory set\'s (' + (why + '), so it offers none for deletion.'))
						]))
				]);
	}
};
var $author$project$Tape$Card$View$listFailureText = function (failure) {
	switch (failure.$) {
		case 0:
			return 'the unit was busy with its card; reopen the panel in a moment';
		case 1:
			return 'the unit didn\'t answer in time';
		case 2:
			var line = failure.a;
			return 'the unit said something out of turn (' + (line + ')');
		default:
			var why = failure.a;
			return why;
	}
};
var $author$project$Tape$Card$View$nameOf = F3(
	function (sent, kind, stem) {
		switch (kind.$) {
			case 0:
				var name = kind.a;
				return name;
			case 1:
				return A2(
					$elm$core$Maybe$withDefault,
					$author$project$Tape$Report$stemText(stem),
					A2(
						$elm$core$Dict$get,
						$author$project$Tape$Report$stemText(stem),
						sent));
			default:
				return A2(
					$elm$core$Maybe$withDefault,
					$author$project$Tape$Report$stemText(stem),
					A2(
						$elm$core$Dict$get,
						$author$project$Tape$Report$stemText(stem),
						sent));
		}
	});
var $author$project$Tape$Card$sayKeepReason = function (reason) {
	switch (reason.$) {
		case 0:
			return 'it was busy with its card; try again in a moment';
		case 1:
			return 'it didn\'t answer in time';
		case 2:
			return 'the open project uses it';
		case 3:
			return 'this firmware can\'t delete files over USB';
		case 4:
			return 'this firmware doesn\'t delete TAPE sources over USB; update it';
		default:
			var why = reason.a;
			return why;
	}
};
var $author$project$Tape$Card$View$noteLine = F2(
	function (named, note) {
		var called = function (stem) {
			return A2(
				$elm$core$Maybe$withDefault,
				$author$project$Tape$Report$stemText(stem),
				A2(
					$elm$core$Maybe$map,
					function (_v2) {
						var name = _v2.c;
						return name;
					},
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (_v1) {
								var entry = _v1.a;
								return _Utils_eq(entry.eV, stem);
							},
							named))));
		};
		switch (note.$) {
			case 0:
				return _List_Nil;
			case 1:
				return _List_Nil;
			case 2:
				var stem = note.a;
				return _List_fromArray(
					[
						$author$project$Tape$Card$View$say(
						'Deleted ' + (called(stem) + ' from the card.'))
					]);
			case 3:
				var stem = note.a;
				return _List_fromArray(
					[
						$author$project$Tape$Card$View$say(
						called(stem) + ' was already gone from the card.')
					]);
			case 4:
				var stem = note.a;
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$p,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('tissue')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								'The unit didn\'t answer as expected, so ' + (called(stem) + ' may already be gone from the card.'))
							]))
					]);
			default:
				var stem = note.a;
				var reason = note.b;
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$p,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('tissue')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								'The unit kept ' + (called(stem) + (': ' + ($author$project$Tape$Card$sayKeepReason(reason) + '.'))))
							]))
					]);
		}
	});
var $author$project$Tape$Card$View$reading = function (console) {
	switch (console.$) {
		case 3:
			return _List_fromArray(
				[
					$author$project$Tape$Card$View$say('Reading the card…')
				]);
		case 4:
			return _List_Nil;
		case 0:
			return _List_Nil;
		case 1:
			return _List_Nil;
		case 2:
			return _List_fromArray(
				[
					$author$project$Tape$Card$View$say('Reading the card…')
				]);
		default:
			return _List_fromArray(
				[
					$author$project$Tape$Card$View$say('Waiting for the unit to answer. If it doesn\'t, CLOSE and connect it again.')
				]);
	}
};
var $author$project$Tape$Card$AskDelete = function (a) {
	return {$: 0, a: a};
};
var $author$project$Tape$Card$ConfirmDelete = {$: 1};
var $author$project$Tape$Card$KeepIt = {$: 2};
var $author$project$Tape$Types$OnCard = function (a) {
	return {$: 14, a: a};
};
var $author$project$Tape$Card$View$row = F5(
	function (kib, console, wire, note, _v0) {
		var entry = _v0.a;
		var kind = _v0.b;
		var name = _v0.c;
		var size = kib(entry.dU);
		var removing = function () {
			switch (console.$) {
				case 4:
					var out = console.b;
					return _Utils_eq(out.eV, entry.eV);
				case 0:
					return false;
				case 1:
					return false;
				case 2:
					return false;
				case 5:
					return false;
				default:
					return false;
			}
		}();
		var confirming = _Utils_eq(
			note,
			$author$project$Tape$Card$Confirm(entry.eV));
		var hands = function () {
			var _v1 = _Utils_Tuple3(kind, removing, confirming);
			switch (_v1.a.$) {
				case 1:
					if (_v1.b) {
						var _v2 = _v1.a;
						return _List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('k')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('DELETING…')
									]))
							]);
					} else {
						if (_v1.c) {
							var _v3 = _v1.a;
							return _List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text('Delete ' + (name + ' from the card? Other projects and Sounds that use it will load with SOURCE MISSING.'))
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('words')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Events$onClick(
													$author$project$Tape$Types$OnCard($author$project$Tape$Card$ConfirmDelete)),
													$elm$html$Html$Attributes$disabled(wire === 1)
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('DELETE')
												])),
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Events$onClick(
													$author$project$Tape$Types$OnCard($author$project$Tape$Card$KeepIt))
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('KEEP')
												]))
										]))
								]);
						} else {
							var _v4 = _v1.a;
							return _List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('words')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Events$onClick(
													$author$project$Tape$Types$OnCard(
														$author$project$Tape$Card$AskDelete(entry.eV))),
													$elm$html$Html$Attributes$disabled(wire === 1)
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('DELETE')
												]))
										]))
								]);
						}
					}
				case 0:
					return _List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('k')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('FACTORY')
								]))
						]);
				default:
					var _v5 = _v1.a;
					return _List_Nil;
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('uline'),
					A2(
					$elm$html$Html$Attributes$attribute,
					'data-stem',
					$author$project$Tape$Report$stemText(entry.eV))
				]),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('v')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(name)
						])),
				A2(
					$elm$core$List$cons,
					A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('tsize')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(size)
							])),
					hands)));
	});
var $author$project$Tape$Card$View$view = F2(
	function (kib, model) {
		var fields = model;
		var _v0 = _Utils_Tuple2(fields.f_, fields.fl);
		if (_v0.a === 1) {
			var _v1 = _v0.a;
			return _List_fromArray(
				[
					$author$project$Tape$Card$View$say('Connect a unit to see the TAPE sources on its card, and delete the ones you imported.')
				]);
		} else {
			switch (_v0.b.$) {
				case 0:
					var _v2 = _v0.a;
					var _v3 = _v0.b;
					return _List_fromArray(
						[
							$author$project$Tape$Card$View$say('Reading the card…')
						]);
				case 2:
					var _v4 = _v0.a;
					var failure = _v0.b.a;
					return _List_fromArray(
						[
							A2(
							$elm$html$Html$p,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('tissue')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									'Couldn\'t read the card\'s sources: ' + ($author$project$Tape$Card$View$listFailureText(failure) + '.'))
								]))
						]);
				default:
					var _v5 = _v0.a;
					var _v6 = _v0.b;
					var entries = _v6.a;
					var note = _v6.b;
					var named = function (entry) {
						var kind = A2($author$project$Tape$Card$kindOf, fields.fD, entry.eV);
						return _Utils_Tuple3(
							entry,
							kind,
							A3($author$project$Tape$Card$View$nameOf, fields.bg, kind, entry.eV));
					};
					var rows = $elm$core$List$isEmpty(entries) ? _List_fromArray(
						[
							$author$project$Tape$Card$View$say('No TAPE sources on the card.')
						]) : A2(
						$elm$core$List$map,
						A2(
							$elm$core$Basics$composeR,
							named,
							A4(
								$author$project$Tape$Card$View$row,
								kib,
								fields.fp,
								$author$project$Tape$Card$Step$wire(model),
								note)),
						entries);
					return _Utils_ap(
						$author$project$Tape$Card$View$factoryLine(fields.fD),
						_Utils_ap(
							$author$project$Tape$Card$View$reading(fields.fp),
							A2(
								$elm$core$List$cons,
								A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('tcard'),
											$author$project$Ui$Control$ariaLabel('THE CARD\'S TAPE SOURCES')
										]),
									rows),
								A2(
									$author$project$Tape$Card$View$noteLine,
									A2($elm$core$List$map, named, entries),
									note))));
			}
		}
	});
var $author$project$Ui$Page$ChoseTheme = function (a) {
	return {$: 0, a: a};
};
var $author$project$Ui$Module$Folded = 1;
var $author$project$Ui$Page$Folding = function (a) {
	return {$: 2, a: a};
};
var $author$project$Ui$Module$Open = 0;
var $author$project$Ui$Module$SetFold = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Ui$Page$ToggleChip = function (a) {
	return {$: 1, a: a};
};
var $elm$html$Html$a = _VirtualDom_node('a');
var $author$project$Ui$Page$ariaBool = function (on) {
	return on ? 'true' : 'false';
};
var $author$project$Ui$Module$chipOf = function (_v0) {
	var c = _v0;
	return c.cV;
};
var $elm$html$Html$h1 = _VirtualDom_node('h1');
var $elm$html$Html$Attributes$href = function (url) {
	return A2(
		$elm$html$Html$Attributes$stringProperty,
		'href',
		_VirtualDom_noJavaScriptUri(url));
};
var $elm$html$Html$i = _VirtualDom_node('i');
var $author$project$Ui$Module$Id = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Ui$Module$idOf = function (_v0) {
	var c = _v0;
	return A2($author$project$Ui$Module$Id, c.cV, c.b1);
};
var $author$project$Ui$Tokens$label = A2($elm$core$Basics$composeR, $author$project$Ui$Tokens$name, $elm$core$String$toUpper);
var $elm$html$Html$main_ = _VirtualDom_node('main');
var $author$project$Ui$Chip$member = F2(
	function (c, _v0) {
		var s = _v0;
		return A2(
			$elm$core$Set$member,
			$author$project$Ui$Chip$label(c),
			s);
	});
var $author$project$Ui$Row$Lone = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Row$Pair = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Ui$Row$Whole = function (a) {
	return {$: 2, a: a};
};
var $author$project$Ui$Module$isFull = function (_v0) {
	var c = _v0;
	return c.dC === 1;
};
var $author$project$Ui$Row$pairUp = function (modules) {
	if (!modules.b) {
		return _List_Nil;
	} else {
		var a = modules.a;
		var rest = modules.b;
		if ($author$project$Ui$Module$isFull(a)) {
			return A2(
				$elm$core$List$cons,
				$author$project$Ui$Row$Whole(a),
				$author$project$Ui$Row$pairUp(rest));
		} else {
			if (rest.b) {
				var b = rest.a;
				var more = rest.b;
				return $author$project$Ui$Module$isFull(b) ? A2(
					$elm$core$List$cons,
					$author$project$Ui$Row$Lone(a),
					$author$project$Ui$Row$pairUp(rest)) : A2(
					$elm$core$List$cons,
					A2($author$project$Ui$Row$Pair, a, b),
					$author$project$Ui$Row$pairUp(more));
			} else {
				return _List_fromArray(
					[
						$author$project$Ui$Row$Lone(a)
					]);
			}
		}
	}
};
var $author$project$Ui$Page$Here = 0;
var $elm$html$Html$b = _VirtualDom_node('b');
var $author$project$Ui$Page$tab = function (t) {
	return A2(
		$elm$html$Html$button,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$classList(
				_List_fromArray(
					[
						_Utils_Tuple2('tab', true),
						_Utils_Tuple2('on', !t.dY)
					])),
				$elm$html$Html$Events$onClick(t.eb)
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$b,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text(t.eh)
					])),
				A2(
				$elm$html$Html$span,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text(t.a6)
					]))
			]));
};
var $author$project$Ui$Tokens$themed = function (t) {
	return A2(
		$elm$html$Html$Attributes$attribute,
		'data-theme',
		$author$project$Ui$Tokens$name(t));
};
var $author$project$Ui$Tokens$themes = _List_fromArray(
	[0, 1]);
var $elm$html$Html$Attributes$title = $elm$html$Html$Attributes$stringProperty('title');
var $author$project$Ui$Module$foldOf = F2(
	function (i, _v0) {
		var s = _v0;
		return A2(
			$elm$core$Set$member,
			$author$project$Ui$Module$idKey(i),
			s) ? 1 : 0;
	});
var $author$project$Ui$Row$members = function (row) {
	switch (row.$) {
		case 0:
			var a = row.a;
			var b = row.b;
			return _List_fromArray(
				[a, b]);
		case 1:
			var a = row.a;
			return _List_fromArray(
				[a]);
		default:
			var a = row.a;
			return _List_fromArray(
				[a]);
	}
};
var $elm$html$Html$h2 = _VirtualDom_node('h2');
var $elm$html$Html$header = _VirtualDom_node('header');
var $author$project$Ui$Routes$destName = function (_v0) {
	var name = _v0.b;
	return name;
};
var $author$project$Ui$Routes$sourceName = function (_v0) {
	var name = _v0.b;
	return name;
};
var $author$project$Ui$Module$jacksOf = function (js) {
	var outs = A2(
		$elm$core$List$filterMap,
		function (j) {
			if (j.$ === 1) {
				var o = j.a;
				return $elm$core$Maybe$Just(
					$author$project$Ui$Routes$sourceName(o));
			} else {
				return $elm$core$Maybe$Nothing;
			}
		},
		js);
	var jack = F2(
		function (dir, l) {
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('jk ' + dir)
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text(l)
							])),
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('hole')
							]),
						_List_Nil)
					]));
		});
	var ins = A2(
		$elm$core$List$filterMap,
		function (j) {
			if (!j.$) {
				var d = j.a;
				return $elm$core$Maybe$Just(
					$author$project$Ui$Routes$destName(d));
			} else {
				return $elm$core$Maybe$Nothing;
			}
		},
		js);
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('jacks')
			]),
		_Utils_ap(
			$elm$core$List$isEmpty(ins) ? _List_Nil : A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('jt')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('IN')
						])),
				A2(
					$elm$core$List$map,
					jack('in'),
					ins)),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('sp')
						]),
					_List_Nil),
				A2(
					$elm$core$List$map,
					jack('out'),
					outs))));
};
var $author$project$Ui$Module$jackRow = function (js) {
	return $elm$core$List$isEmpty(js) ? $elm$html$Html$text('') : $author$project$Ui$Module$jacksOf(js);
};
var $elm$html$Html$section = _VirtualDom_node('section');
var $elm$html$Html$small = _VirtualDom_node('small');
var $author$project$Ui$Module$view = F2(
	function (_v0, _v1) {
		var fold = _v0.fJ;
		var toggle = _v0.gz;
		var c = _v1;
		var folded = fold === 1;
		return A2(
			$elm$html$Html$section,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('sec', true),
							_Utils_Tuple2('folded', folded)
						]))
				]),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$header,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('handle'),
									$elm$html$Html$Events$onClick(toggle),
									A2(
									$elm$html$Html$Attributes$attribute,
									'aria-expanded',
									folded ? 'false' : 'true')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('fold')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('▾')
										])),
									A2(
									$elm$html$Html$h2,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text(c.b1),
											A2(
											$elm$html$Html$small,
											_List_Nil,
											_List_fromArray(
												[
													$elm$html$Html$text(c.$7)
												]))
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('sum')
										]),
									A2(
										$elm$core$List$map,
										function (_v2) {
											var k = _v2.a;
											var v = _v2.b;
											return A2(
												$elm$html$Html$span,
												_List_Nil,
												_List_fromArray(
													[
														$elm$html$Html$text(k + ' '),
														A2(
														$elm$html$Html$b,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text(v)
															]))
													]));
										},
										c.dI))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hmenu')
								]),
							c.df)
						])),
				folded ? _List_Nil : _List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('body')
							]),
						c.cS),
						$author$project$Ui$Module$jackRow(c.da)
					])));
	});
var $author$project$Ui$Row$view = F3(
	function (toMsg, folds, row) {
		var ms = $author$project$Ui$Row$members(row);
		var fold = A2(
			$elm$core$List$any,
			function (m) {
				return A2(
					$author$project$Ui$Module$foldOf,
					$author$project$Ui$Module$idOf(m),
					folds) === 1;
			},
			ms) ? 1 : 0;
		var toggle = toMsg(
			A2(
				$author$project$Ui$Module$SetFold,
				A2($elm$core$List$map, $author$project$Ui$Module$idOf, ms),
				function () {
					if (fold === 1) {
						return 0;
					} else {
						return 1;
					}
				}()));
		var one = $author$project$Ui$Module$view(
			{fJ: fold, gz: toggle});
		switch (row.$) {
			case 0:
				var a = row.a;
				var b = row.b;
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('prow')
						]),
					_List_fromArray(
						[
							one(a),
							one(b)
						]));
			case 1:
				var a = row.a;
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('prow')
						]),
					_List_fromArray(
						[
							one(a),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('blank')
								]),
							_List_Nil)
						]));
			default:
				var a = row.a;
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$classList(
							_List_fromArray(
								[
									_Utils_Tuple2('prow', true),
									_Utils_Tuple2('one', true)
								]))
						]),
					_List_fromArray(
						[
							one(a)
						]));
		}
	});
var $author$project$Ui$Page$view = F3(
	function (toMsg, _v0, _v1) {
		var s = _v0;
		var c = _v1;
		var shown = A2(
			$elm$core$List$filter,
			function (m) {
				return !A2(
					$author$project$Ui$Chip$member,
					$author$project$Ui$Module$chipOf(m),
					s.a4);
			},
			c.cr);
		var foldAll = function (f) {
			return toMsg(
				$author$project$Ui$Page$Folding(
					A2(
						$author$project$Ui$Module$SetFold,
						A2($elm$core$List$map, $author$project$Ui$Module$idOf, shown),
						f)));
		};
		var chips = A3(
			$elm$core$List$foldl,
			F2(
				function (m, acc) {
					return A2(
						$elm$core$List$member,
						$author$project$Ui$Module$chipOf(m),
						acc) ? acc : _Utils_ap(
						acc,
						_List_fromArray(
							[
								$author$project$Ui$Module$chipOf(m)
							]));
				}),
			_List_Nil,
			c.cr);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('ui page'),
					$author$project$Ui$Tokens$themed(s.bj)
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ptop')
						]),
					_Utils_ap(
						_List_fromArray(
							[
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('row')
									]),
								A2(
									$elm$core$List$cons,
									A2(
										$elm$html$Html$a,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('brand'),
												$elm$html$Html$Attributes$href('../'),
												$elm$html$Html$Attributes$title('Chimera: the site\'s home')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('CHIMERA')
											])),
									A2(
										$elm$core$List$cons,
										A2(
											$elm$html$Html$a,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('manual'),
													$elm$html$Html$Attributes$href('../manual/preenfm3/0.4/'),
													$elm$html$Html$Attributes$title('The manual')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('MANUAL')
												])),
										_Utils_ap(
											A2($elm$core$List$map, $author$project$Ui$Page$tab, c.dq),
											_Utils_ap(
												$elm$core$List$isEmpty(c.cK) ? _List_Nil : A2(
													$elm$core$List$cons,
													A2(
														$elm$html$Html$span,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('sep')
															]),
														_List_Nil),
													A2($elm$core$List$map, $author$project$Ui$Page$tab, c.cK)),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('themesw')
															]),
														A2(
															$elm$core$List$map,
															function (t) {
																return A2(
																	$elm$html$Html$button,
																	_List_fromArray(
																		[
																			$elm$html$Html$Attributes$classList(
																			_List_fromArray(
																				[
																					_Utils_Tuple2(
																					'on',
																					_Utils_eq(t, s.bj))
																				])),
																			A2(
																			$elm$html$Html$Attributes$attribute,
																			'aria-pressed',
																			$author$project$Ui$Page$ariaBool(
																				_Utils_eq(t, s.bj))),
																			$elm$html$Html$Events$onClick(
																			toMsg(
																				$author$project$Ui$Page$ChoseTheme(t)))
																		]),
																	_List_fromArray(
																		[
																			$elm$html$Html$text(
																			$author$project$Ui$Tokens$label(t))
																		]));
															},
															$author$project$Ui$Tokens$themes)),
														A2(
														$elm$html$Html$span,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('unit')
															]),
														function () {
															var _v2 = c.f_;
															if (_v2.$ === 1) {
																var l = _v2.a;
																return _List_fromArray(
																	[
																		A2(
																		$elm$html$Html$i,
																		_List_fromArray(
																			[
																				$elm$html$Html$Attributes$class('live')
																			]),
																		_List_Nil),
																		$elm$html$Html$text(l)
																	]);
															} else {
																return _List_fromArray(
																	[
																		A2($elm$html$Html$i, _List_Nil, _List_Nil),
																		$elm$html$Html$text('NO UNIT')
																	]);
															}
														}())
													])))))),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('row chips')
									]),
								A2(
									$elm$core$List$cons,
									A2(
										$elm$html$Html$span,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('k')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('SHOW')
											])),
									_Utils_ap(
										A2(
											$elm$core$List$map,
											function (chip) {
												return A2(
													$elm$html$Html$button,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$classList(
															_List_fromArray(
																[
																	_Utils_Tuple2('chip', true),
																	_Utils_Tuple2(
																	'off',
																	A2($author$project$Ui$Chip$member, chip, s.a4))
																])),
															A2(
															$elm$html$Html$Attributes$attribute,
															'aria-pressed',
															$author$project$Ui$Page$ariaBool(
																!A2($author$project$Ui$Chip$member, chip, s.a4))),
															$elm$html$Html$Events$onClick(
															toMsg(
																$author$project$Ui$Page$ToggleChip(chip)))
														]),
													_List_fromArray(
														[
															$elm$html$Html$text(
															$author$project$Ui$Chip$label(chip))
														]));
											},
											chips),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$button,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('chip push'),
														$elm$html$Html$Events$onClick(
														foldAll(1))
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('FOLD ALL')
													])),
												A2(
												$elm$html$Html$button,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('chip'),
														$elm$html$Html$Events$onClick(
														foldAll(0))
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('OPEN ALL')
													]))
											]))))
							]),
						A2(
							$elm$core$List$map,
							function (x) {
								return A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('row')
										]),
									_List_fromArray(
										[x]));
							},
							c.dH))),
					A2(
					$elm$html$Html$main_,
					_List_Nil,
					A2(
						$elm$core$List$cons,
						A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('pagehead')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$h1,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text(c.b1)
										])),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('meta')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(c.dg)
										]))
								])),
						_Utils_ap(
							($elm$core$List$isEmpty(c.cS) || (!$elm$core$List$isEmpty(shown))) ? _List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('prows')
										]),
									A2(
										$elm$core$List$map,
										A2(
											$author$project$Ui$Row$view,
											A2($elm$core$Basics$composeR, $author$project$Ui$Page$Folding, toMsg),
											s.cl),
										$author$project$Ui$Row$pairUp(shown)))
								]) : _List_Nil,
							$elm$core$List$isEmpty(c.cS) ? _List_Nil : _List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('pbody')
										]),
									c.cS)
								]))))
				]));
	});
var $author$project$Tape$View$view = F4(
	function (pageMsg, toMsg, page, model) {
		var fields = model;
		return A3(
			$author$project$Ui$Page$view,
			pageMsg,
			page,
			A2(
				$author$project$Ui$Page$modules,
				_List_fromArray(
					[
						A2(
						$author$project$Ui$Module$body,
						_List_fromArray(
							[
								A2(
								$elm$html$Html$map,
								A2($elm$core$Basics$composeR, $author$project$Tape$Types$Hand, toMsg),
								A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('upd tape'),
											$elm$html$Html$Attributes$id('tape-drop')
										]),
									A3($author$project$Tape$View$body, fields.f_, fields.fp, fields.b)))
							]),
						$author$project$Ui$Module$full(
							A2($author$project$Ui$Module$new, 16, 'IMPORT'))),
						A2(
						$author$project$Ui$Module$body,
						_List_fromArray(
							[
								A2(
								$elm$html$Html$map,
								A2($elm$core$Basics$composeR, $author$project$Tape$Types$Hand, toMsg),
								A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('upd tape-card'),
											$elm$html$Html$Attributes$id('tape-card')
										]),
									A2($author$project$Tape$Card$View$view, $author$project$Tape$View$kib, model)))
							]),
						$author$project$Ui$Module$full(
							A2($author$project$Ui$Module$new, 16, 'ON THE CARD')))
					]),
				A2(
					$author$project$Ui$Page$link,
					$author$project$Ui$Page$Linked('UNIT · TAPE IMPORT'),
					A2(
						$author$project$Ui$Page$meta,
						$author$project$Tape$View$meta(fields.b),
						$author$project$Ui$Page$new('TAPE IMPORT')))));
	});
var $author$project$Update$Types$Close = {$: 13};
var $author$project$Update$View$btn = F2(
	function (label, msg) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('hbtn'),
					$elm$html$Html$Events$onClick(msg)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(label)
				]));
	});
var $author$project$Update$View$buttons = $elm$html$Html$div(
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class('connect')
		]));
var $author$project$Update$View$fact = F2(
	function (key, value) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('uline')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('k')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(key)
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('v')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(value)
						]))
				]));
	});
var $author$project$Update$View$showVersion = function (version) {
	var _v0 = A2(
		$elm$core$Maybe$map,
		A2($elm$core$Basics$composeR, $author$project$Update$Read$trimPlus, $elm$core$String$words),
		version);
	if (!_v0.$) {
		if ((_v0.a.b && _v0.a.b.b) && (!_v0.a.b.b.b)) {
			var _v1 = _v0.a;
			var number = _v1.a;
			var _v2 = _v1.b;
			var hash = _v2.a;
			return number + (' (' + (hash + ')'));
		} else {
			var ws = _v0.a;
			return A2($elm$core$String$join, ' ', ws);
		}
	} else {
		return 'UNKNOWN';
	}
};
var $author$project$Update$View$change = F2(
	function (unit, release) {
		return A2(
			$author$project$Update$View$fact,
			'UPDATE',
			$author$project$Update$View$showVersion(unit.fk) + (' → ' + $author$project$Update$View$showVersion(
				$elm$core$Maybe$Just(release.b5))));
	});
var $author$project$Update$Types$Cancel = {$: 4};
var $author$project$Update$Types$Go = {$: 3};
var $author$project$Update$View$say = function (line) {
	return A2(
		$elm$html$Html$p,
		_List_Nil,
		_List_fromArray(
			[
				$elm$html$Html$text(line)
			]));
};
var $author$project$Update$View$confirm = F3(
	function (fields, unit, release) {
		return _List_fromArray(
			[
				A2($author$project$Update$View$change, unit, release),
				$author$project$Update$View$say(
				function () {
					var _v0 = _Utils_Tuple2(
						fields.eq,
						A2($author$project$Update$Read$offer, unit, release));
					if (_v0.a === 1) {
						var _v1 = _v0.a;
						return 'Can\'t tell which version this unit had, so this can\'t say whether it is an update, a reinstall or a downgrade. It writes the firmware to the unit in update mode, then installs bank 2 when it restarts.';
					} else {
						switch (_v0.b) {
							case 2:
								var _v2 = _v0.a;
								var _v3 = _v0.b;
								return 'This reinstalls the version the unit already runs.';
							case 3:
								var _v4 = _v0.a;
								var _v5 = _v0.b;
								return 'THIS IS A DOWNGRADE: the unit gets an older firmware. Projects and Sounds saved by the newer one may not load the same, or at all.';
							case 0:
								var _v6 = _v0.a;
								var _v7 = _v0.b;
								return 'This updates the unit\'s firmware.';
							case 1:
								var _v8 = _v0.a;
								var _v9 = _v0.b;
								return 'This updates the unit\'s firmware.';
							default:
								var _v10 = _v0.a;
								var _v11 = _v0.b;
								return 'This updates the unit\'s firmware.';
						}
					}
				}()),
				$author$project$Update$View$say('Don\'t unplug the unit or power it off until this page says DONE. It takes about two minutes.'),
				$author$project$Update$View$say('If the project has unsaved changes, you\'ll be asked to save or drop them first.'),
				$author$project$Update$View$say('Your projects and Sounds on the card stay. The bootloader is never touched.'),
				$author$project$Update$View$buttons(
				_List_fromArray(
					[
						A2(
						$author$project$Update$View$btn,
						function () {
							var _v12 = fields.eq;
							if (_v12 === 1) {
								return 'FINISH THE UPDATE';
							} else {
								return 'START UPDATE';
							}
						}(),
						$author$project$Update$Types$Go),
						A2($author$project$Update$View$btn, 'CANCEL', $author$project$Update$Types$Cancel)
					]))
			]);
	});
var $author$project$Update$Types$CheckAgain = {$: 7};
var $author$project$Update$Types$ConnectPort = {$: 9};
var $author$project$Update$Types$TryAgain = {$: 8};
var $author$project$Update$Types$WriteAgain = {$: 6};
var $author$project$Links$latestUrl = 'https://github.com/joegiralt/chimera-releases/releases/latest';
var $elm$html$Html$li = _VirtualDom_node('li');
var $elm$html$Html$ol = _VirtualDom_node('ol');
var $elm$html$Html$Attributes$rel = _VirtualDom_attribute('rel');
var $elm$html$Html$Attributes$target = $elm$html$Html$Attributes$stringProperty('target');
var $author$project$Update$View$bootloaderSteps = _List_fromArray(
	[
		$author$project$Update$View$say('Or finish from the bootloader, which is never touched:'),
		A2(
		$elm$html$Html$ol,
		_List_Nil,
		_List_fromArray(
			[
				A2(
				$elm$html$Html$li,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('Over USB: hold MENU while you power the unit on, press button 2 (DFU Mode), then press WRITE AGAIN here (or, on a page without it, FINISH THE UPDATE on the editor\'s connect page).')
					])),
				A2(
				$elm$html$Html$li,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('With the SD card: get CHIMERA.BIN and CHIMERA.BK2 from the '),
						A2(
						$elm$html$Html$a,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$href($author$project$Links$latestUrl),
								$elm$html$Html$Attributes$target('_blank'),
								$elm$html$Html$Attributes$rel('noopener')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('release page')
							])),
						$elm$html$Html$text('; hold MENU while you power the unit on, press button 3 (SD card access), copy both files to the card\'s top folder (choose Replace) and eject it; press MENU, step with − / + until it shows CHIMERA.BIN, and press button 1. Chimera installs CHIMERA.BK2 on its first start: leave it on while the screen says DON\'T POWER OFF.')
					]))
			]))
	]);
var $author$project$Update$View$sdList = A2(
	$elm$html$Html$ol,
	_List_Nil,
	_List_fromArray(
		[
			A2(
			$elm$html$Html$li,
			_List_Nil,
			_List_fromArray(
				[
					$elm$html$Html$text('Get CHIMERA.BIN and CHIMERA.BK2 from the '),
					A2(
					$elm$html$Html$a,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$href($author$project$Links$latestUrl),
							$elm$html$Html$Attributes$target('_blank'),
							$elm$html$Html$Attributes$rel('noopener')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('release page')
						])),
					$elm$html$Html$text('.')
				])),
			A2(
			$elm$html$Html$li,
			_List_Nil,
			_List_fromArray(
				[
					$elm$html$Html$text('Hold MENU while you power the unit on, then press button 3 (SD card access).')
				])),
			A2(
			$elm$html$Html$li,
			_List_Nil,
			_List_fromArray(
				[
					$elm$html$Html$text('Copy both files to the card\'s top folder (choose Replace), and eject it.')
				])),
			A2(
			$elm$html$Html$li,
			_List_Nil,
			_List_fromArray(
				[
					$elm$html$Html$text('Press MENU, step with − / + until it shows CHIMERA.BIN, and press button 1.')
				])),
			A2(
			$elm$html$Html$li,
			_List_Nil,
			_List_fromArray(
				[
					$elm$html$Html$text('Chimera installs CHIMERA.BK2 on its first start. Leave it on while the screen says DON\'T POWER OFF.')
				]))
		]));
var $author$project$Update$View$sdSteps = _List_fromArray(
	[
		$author$project$Update$View$say('Or use the SD card instead:'),
		$author$project$Update$View$sdList
	]);
var $author$project$Update$View$failedAfter = F2(
	function (self, failure) {
		switch (failure.$) {
			case 0:
				var why = failure.a;
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say('THE FIRMWARE WRITE WAS CUT OFF (' + (why + ').')),
							$author$project$Update$View$say('The unit can\'t be bricked: its bootloader is never touched. Finish from the bootloader:'),
							A2(
							$elm$html$Html$ol,
							_List_Nil,
							_List_fromArray(
								[
									A2(
									$elm$html$Html$li,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text('Over USB: hold MENU while you power the unit on, press button 2 (DFU Mode), then press WRITE AGAIN here.')
										]))
								])),
							$author$project$Update$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Update$View$btn, 'WRITE AGAIN', $author$project$Update$Types$WriteAgain),
									A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
								]))
						]),
					$author$project$Update$View$sdSteps);
			case 1:
				var why = failure.a;
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say('THE FIRMWARE IS WRITTEN, BUT THE UNIT DIDN\'T RESTART BY ITSELF (' + (why + ').')),
							$author$project$Update$View$say('Switch the unit off and on (or unplug the USB cable and plug it back in), then press CHECK AGAIN: it starts the new firmware and installs bank 2.'),
							$author$project$Update$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Update$View$btn, 'CHECK AGAIN', $author$project$Update$Types$CheckAgain),
									A2($author$project$Update$View$btn, 'CONNECT UNIT…', $author$project$Update$Types$ConnectPort),
									A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
								]))
						]),
					$author$project$Update$View$bootloaderSteps);
			case 2:
				var cause = failure.a;
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say('THE FIRMWARE IS WRITTEN, BUT THE UNIT HASN\'T ANSWERED (' + (cause + '). What to do depends on its screen:')),
							A2(
							$elm$html$Html$ol,
							_List_Nil,
							_List_fromArray(
								[
									A2(
									$elm$html$Html$li,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text('DON\'T POWER OFF: it is still installing. Leave it on; when the screen changes, press CHECK AGAIN.')
										])),
									A2(
									$elm$html$Html$li,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text('Its usual screen: press CHECK AGAIN. If it still doesn\'t answer, switch it off and on (only if the screen does NOT say DON\'T POWER OFF), then CHECK AGAIN.')
										])),
									A2(
									$elm$html$Html$li,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text('Blank or dark: it is waiting in update mode. Unplug the USB cable, plug it back in, then press CHECK AGAIN.')
										])),
									A2(
									$elm$html$Html$li,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text('If this page never had the unit\'s port (FINISH THE UPDATE from the connect page), press CONNECT UNIT… and pick it.')
										]))
								])),
							$author$project$Update$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Update$View$btn, 'CHECK AGAIN', $author$project$Update$Types$CheckAgain),
									A2($author$project$Update$View$btn, 'CONNECT UNIT…', $author$project$Update$Types$ConnectPort),
									A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
								]))
						]),
					$author$project$Update$View$bootloaderSteps);
			case 3:
				var why = failure.a;
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say(
							(self ? 'THE UPDATE ISN\'T FINISHED: ' : 'THE FIRMWARE IS WRITTEN, BUT THE UPDATE ISN\'T FINISHED: ') + (why + '.')),
							$author$project$Update$View$say('Press TRY AGAIN: the editor asks the unit what it runs now and finishes from there.'),
							$author$project$Update$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Update$View$btn, 'TRY AGAIN', $author$project$Update$Types$TryAgain),
									A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
								]))
						]),
					$author$project$Update$View$sdSteps);
			case 5:
				var cause = failure.a;
				return _List_fromArray(
					[
						$author$project$Update$View$say('THE UNIT HASN\'T COME BACK FROM ITS OWN INSTALL (' + (cause + '). It writes its firmware, restarts and installs bank 2: up to three minutes.')),
						$author$project$Update$View$say('The unit may still be updating itself: don\'t power it off or unplug it while its screen shows it working.'),
						$author$project$Update$View$say('If its screen says DON\'T POWER OFF, leave it on and press CHECK AGAIN when it changes. Otherwise press CHECK AGAIN.'),
						$author$project$Update$View$buttons(
						_List_fromArray(
							[
								A2($author$project$Update$View$btn, 'CHECK AGAIN', $author$project$Update$Types$CheckAgain),
								A2($author$project$Update$View$btn, 'CONNECT UNIT…', $author$project$Update$Types$ConnectPort),
								A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
							])),
						$author$project$Update$View$say('If it never comes back, finish from the bootloader, which is never touched: CHIMERA.BIN is already on the card.'),
						A2(
						$elm$html$Html$ol,
						_List_Nil,
						_List_fromArray(
							[
								A2(
								$elm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text('Hold MENU while you power the unit on.')
									])),
								A2(
								$elm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text('Under Firmware to flash, step with − / + until it shows CHIMERA.BIN.')
									])),
								A2(
								$elm$html$Html$li,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text('Press button 1 (flash). Chimera installs CHIMERA.BK2 on its first start: leave it on while the screen says DON\'T POWER OFF.')
									]))
							]))
					]);
			case 6:
				var id = failure.a;
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say('THE UNIT THAT ANSWERED AFTER THE RESTART IS ANOTHER ONE (unit ' + (id + '), not the one being updated.')),
							$author$project$Update$View$say('Unplug the other units (or close the programs using them), keep this one connected, then press CHECK AGAIN.'),
							$author$project$Update$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Update$View$btn, 'CHECK AGAIN', $author$project$Update$Types$CheckAgain),
									A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
								]))
						]),
					$author$project$Update$View$bootloaderSteps);
			default:
				var why = failure.a;
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say('THE UPDATE STOPPED AFTER THE FIRMWARE WRITE BEGAN: ' + (why + '.')),
							$author$project$Update$View$say('Press CHECK AGAIN: the editor asks the unit what it runs now and finishes from there.'),
							$author$project$Update$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Update$View$btn, 'CHECK AGAIN', $author$project$Update$Types$CheckAgain),
									A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
								]))
						]),
					$author$project$Update$View$bootloaderSteps);
		}
	});
var $author$project$Update$Types$DiscardAndUpdate = {$: 11};
var $author$project$Update$Types$Pick = {$: 5};
var $author$project$Update$Types$SaveAndUpdate = {$: 10};
var $author$project$Update$View$bootloaderName = function (loader) {
	if (!loader.$) {
		var version = loader.a;
		return 'bootloader ' + version;
	} else {
		return 'an unknown bootloader';
	}
};
var $author$project$Update$View$driverSteps = _List_fromArray(
	[
		$author$project$Update$View$say('On Windows, the browser needs a driver for update mode, once:'),
		A2(
		$elm$html$Html$ol,
		_List_Nil,
		_List_fromArray(
			[
				A2(
				$elm$html$Html$li,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('Download Zadig from '),
						A2(
						$elm$html$Html$a,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$href('https://zadig.akeo.ie/'),
								$elm$html$Html$Attributes$target('_blank'),
								$elm$html$Html$Attributes$rel('noopener')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('zadig.akeo.ie')
							])),
						$elm$html$Html$text(' and run it.')
					])),
				A2(
				$elm$html$Html$li,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('In Options, tick List All Devices.')
					])),
				A2(
				$elm$html$Html$li,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('Select STM32 BOOTLOADER.')
					])),
				A2(
				$elm$html$Html$li,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('Pick WinUSB and press Install Driver (or Replace Driver).')
					])),
				A2(
				$elm$html$Html$li,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('Come back here and press WRITE AGAIN.')
					]))
			]))
	]);
var $author$project$Links$bootloaderGuideUrl = 'https://github.com/joegiralt/chimera/blob/main/docs/guide/BOOTLOADER.md';
var $author$project$Update$View$guideLink = A2(
	$elm$html$Html$p,
	_List_Nil,
	_List_fromArray(
		[
			$elm$html$Html$text('Which bootloader the unit has, and moving between them: '),
			A2(
			$elm$html$Html$a,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$href($author$project$Links$bootloaderGuideUrl),
					$elm$html$Html$Attributes$target('_blank'),
					$elm$html$Html$Attributes$rel('noopener')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('The bootloader: 1.09, 1.10 and 1.11')
				])),
			$elm$html$Html$text('.')
		]));
var $author$project$Update$View$leaveUpdateMode = $author$project$Update$View$say('To leave update mode without updating: unplug the USB cable and plug it back in; the unit starts its old firmware as before (CHIMERA.BK2 may already be on the card: that is harmless).');
var $author$project$Update$Types$UseDfu = {$: 12};
var $author$project$Update$View$selfWayOut = function (webusb) {
	return $author$project$Update$View$buttons(
		A2(
			$elm$core$List$cons,
			A2($author$project$Update$View$btn, 'TRY AGAIN', $author$project$Update$Types$TryAgain),
			_Utils_ap(
				webusb ? _List_fromArray(
					[
						A2($author$project$Update$View$btn, 'USE UPDATE MODE (DFU)', $author$project$Update$Types$UseDfu)
					]) : _List_Nil,
				_List_fromArray(
					[
						A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
					]))));
};
var $author$project$Update$View$wayOut = function (inDfu) {
	var _v0 = inDfu.ck;
	if (!_v0) {
		return A2($elm$core$List$cons, $author$project$Update$View$leaveUpdateMode, $author$project$Update$View$bootloaderSteps);
	} else {
		return $author$project$Update$View$bootloaderSteps;
	}
};
var $author$project$Update$View$written = function (inDfu) {
	var _v0 = inDfu.ck;
	if (!_v0) {
		return $author$project$Update$View$say('Nothing has been written.');
	} else {
		return $author$project$Update$View$say('THE FIRMWARE AREA IS ONLY PARTLY WRITTEN (an earlier write was cut off, or the unit was left in update mode). Don\'t just unplug it: it won\'t start its old firmware. Finish the write here, or from the bootloader.');
	}
};
var $author$project$Update$View$failedBefore = F4(
	function (windows, webusb, unit, failure) {
		switch (failure.$) {
			case 0:
				var loaded = failure.a;
				return _List_fromArray(
					[
						$author$project$Update$View$say('THE PROJECT HAS UNSAVED CHANGES. Save them or drop them, and the update goes on; or CANCEL and keep working.'),
						function () {
						if (!loaded.$) {
							return $author$project$Update$View$say('SAVE AND UPDATE saves the project over its own file. DISCARD AND UPDATE reloads it as last saved, dropping the changes.');
						} else {
							return $author$project$Update$View$say('This project was never saved: SAVE AND UPDATE saves it as a new project named BEFORE_UPDATE.');
						}
					}(),
						$author$project$Update$View$buttons(
						A2(
							$elm$core$List$cons,
							A2($author$project$Update$View$btn, 'SAVE AND UPDATE', $author$project$Update$Types$SaveAndUpdate),
							_Utils_ap(
								function () {
									if (!loaded.$) {
										return _List_fromArray(
											[
												A2($author$project$Update$View$btn, 'DISCARD AND UPDATE', $author$project$Update$Types$DiscardAndUpdate)
											]);
									} else {
										return _List_Nil;
									}
								}(),
								_List_fromArray(
									[
										A2($author$project$Update$View$btn, 'CANCEL', $author$project$Update$Types$Cancel)
									])))),
						$author$project$Update$View$say('Nothing has been written.')
					]);
			case 1:
				var why = failure.a;
				return _List_fromArray(
					[
						$author$project$Update$View$say(why + '.'),
						$author$project$Update$View$say(
						'Nothing was flashed: the unit still runs ' + ($author$project$Update$View$showVersion(unit.fk) + '. Check the USB cable, then press TRY AGAIN.')),
						$author$project$Update$View$buttons(
						_List_fromArray(
							[
								A2($author$project$Update$View$btn, 'TRY AGAIN', $author$project$Update$Types$TryAgain),
								A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
							]))
					]);
			case 8:
				var why = failure.a;
				return _List_fromArray(
					[
						$author$project$Update$View$say('THE UNIT REFUSED TO INSTALL THE FIRMWARE ITSELF: ' + (why + '.')),
						$author$project$Update$View$say(
						'Nothing was written: the unit still runs ' + ($author$project$Update$View$showVersion(unit.fk) + '.')),
						$author$project$Update$View$selfWayOut(webusb)
					]);
			case 9:
				var why = failure.a;
				return _List_fromArray(
					[
						$author$project$Update$View$say('THE UNIT STOPPED ITS OWN INSTALL (' + (why + ') AND STARTED ITS OLD FIRMWARE AGAIN, UNTOUCHED.')),
						$author$project$Update$View$say(
						'It still runs ' + ($author$project$Update$View$showVersion(unit.fk) + '.')),
						$author$project$Update$View$selfWayOut(webusb)
					]);
			case 10:
				var id = failure.a;
				return _List_fromArray(
					[
						$author$project$Update$View$say('THE UNIT THAT ANSWERED IS ANOTHER ONE (unit ' + (id + '), not the one you chose to update.')),
						$author$project$Update$View$say('Nothing was written. Unplug the other units, connect this one, then press TRY AGAIN.'),
						$author$project$Update$View$buttons(
						_List_fromArray(
							[
								A2($author$project$Update$View$btn, 'TRY AGAIN', $author$project$Update$Types$TryAgain),
								A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
							]))
					]);
			case 11:
				var loader = failure.a;
				return _List_fromArray(
					[
						$author$project$Update$View$say(
						'The unit runs ' + ($author$project$Update$View$bootloaderName(loader) + (', and this update is tested behind ' + (A2($elm$core$String$join, ', ', $author$project$Update$Bootloader$tested) + ' only: nothing flashed.')))),
						$author$project$Update$View$say('Install from the card with the bootloader menu instead:'),
						$author$project$Update$View$sdList,
						$author$project$Update$View$guideLink,
						$author$project$Update$View$buttons(
						_List_fromArray(
							[
								A2($author$project$Update$View$btn, 'TRY AGAIN', $author$project$Update$Types$TryAgain),
								A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
							]))
					]);
			case 7:
				var why = failure.a;
				return _List_fromArray(
					[
						$author$project$Update$View$say('THE UPDATE STOPPED: ' + (why + '.')),
						$author$project$Update$View$say('Nothing was flashed. Press TRY AGAIN, or CLOSE and reload the page.'),
						$author$project$Update$View$buttons(
						_List_fromArray(
							[
								A2($author$project$Update$View$btn, 'TRY AGAIN', $author$project$Update$Types$TryAgain),
								A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
							]))
					]);
			case 2:
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say('THE UNIT DIDN\'T ANSWER THE REQUEST FOR UPDATE MODE. It may be in update mode already, its screen dark.'),
							$author$project$Update$View$say('If the screen is dark: press CHOOSE UPDATE DEVICE and pick STM32 BOOTLOADER to go on. Nothing has been flashed yet.'),
							$author$project$Update$View$say('If it shows its usual screen: press TRY AGAIN.'),
							$author$project$Update$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Update$View$btn, 'CHOOSE UPDATE DEVICE', $author$project$Update$Types$Pick),
									A2($author$project$Update$View$btn, 'TRY AGAIN', $author$project$Update$Types$TryAgain),
									A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
								])),
							$author$project$Update$View$leaveUpdateMode
						]),
					$author$project$Update$View$bootloaderSteps);
			case 3:
				var inDfu = failure.a;
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say('NO UPDATE DEVICE WAS CHOSEN. The unit is waiting in update mode (its screen dark).'),
							$author$project$Update$View$written(inDfu),
							$author$project$Update$View$say('Press WRITE AGAIN and pick STM32 BOOTLOADER.')
						]),
					_Utils_ap(
						windows ? $author$project$Update$View$driverSteps : _List_Nil,
						_Utils_ap(
							_List_fromArray(
								[
									$author$project$Update$View$buttons(
									_List_fromArray(
										[
											A2($author$project$Update$View$btn, 'WRITE AGAIN', $author$project$Update$Types$WriteAgain),
											A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
										]))
								]),
							$author$project$Update$View$wayOut(inDfu))));
			case 4:
				var inDfu = failure.a;
				var why = failure.b;
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say('THAT ISN\'T THE UNIT\'S UPDATE DEVICE. ' + (why + '.')),
							$author$project$Update$View$written(inDfu),
							$author$project$Update$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Update$View$btn, 'WRITE AGAIN', $author$project$Update$Types$WriteAgain),
									A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
								]))
						]),
					$author$project$Update$View$wayOut(inDfu));
			case 5:
				var inDfu = failure.a;
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say('THE BROWSER CAN\'T OPEN THE UNIT\'S UPDATE DEVICE. The bootloader is never touched.'),
							$author$project$Update$View$written(inDfu),
							$author$project$Update$View$say('Another program may hold it: on Linux, fwupd takes every new DFU device for a moment (the editor waited 10 seconds for it). Press WRITE AGAIN to try once more.'),
							$author$project$Update$View$say('Or write it from a terminal with dfu-util, in the folder holding the release\'s CHIMERA.BIN:'),
							A2(
							$elm$html$Html$p,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('code')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('dfu-util -a0 -d 0x0483:0xdf11 -s 0x8020000:leave -D CHIMERA.BIN')
								]))
						]),
					_Utils_ap(
						windows ? $author$project$Update$View$driverSteps : _List_fromArray(
							[
								$author$project$Update$View$say('Close any other program using it (dfu-util, STM32CubeProgrammer). On Linux, give your user access to it once:'),
								A2(
								$elm$html$Html$p,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('code')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('echo \'SUBSYSTEM==\"usb\", ATTRS{idVendor}==\"0483\", ATTRS{idProduct}==\"df11\", TAG+=\"uaccess\"\' | sudo tee /etc/udev/rules.d/70-stm32-dfu.rules && sudo udevadm control --reload && sudo udevadm trigger')
									])),
								$author$project$Update$View$say('Then press WRITE AGAIN.')
							]),
						_Utils_ap(
							_List_fromArray(
								[
									$author$project$Update$View$buttons(
									_List_fromArray(
										[
											A2($author$project$Update$View$btn, 'WRITE AGAIN', $author$project$Update$Types$WriteAgain),
											A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
										]))
								]),
							$author$project$Update$View$wayOut(inDfu))));
			default:
				var inDfu = failure.a;
				var why = failure.b;
				return _Utils_ap(
					_List_fromArray(
						[
							$author$project$Update$View$say('THE UPDATE STOPPED BEFORE WRITING: ' + (why + '.')),
							$author$project$Update$View$written(inDfu),
							$author$project$Update$View$say('Press WRITE AGAIN to pick the device again.'),
							$author$project$Update$View$buttons(
							_List_fromArray(
								[
									A2($author$project$Update$View$btn, 'WRITE AGAIN', $author$project$Update$Types$WriteAgain),
									A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
								]))
						]),
					$author$project$Update$View$wayOut(inDfu));
		}
	});
var $author$project$Update$Types$Choose = {$: 1};
var $author$project$Update$Types$Start = {$: 2};
var $author$project$Update$View$offerButton = F2(
	function (mode, comparison) {
		var _v0 = _Utils_Tuple2(mode, comparison);
		if (_v0.a === 1) {
			var _v1 = _v0.a;
			return 'FINISH THE UPDATE…';
		} else {
			switch (_v0.b) {
				case 2:
					var _v2 = _v0.a;
					var _v3 = _v0.b;
					return 'REINSTALL…';
				case 3:
					var _v4 = _v0.a;
					var _v5 = _v0.b;
					return 'DOWNGRADE…';
				case 0:
					var _v6 = _v0.a;
					var _v7 = _v0.b;
					return 'UPDATE…';
				case 1:
					var _v8 = _v0.a;
					var _v9 = _v0.b;
					return 'UPDATE…';
				default:
					var _v10 = _v0.a;
					var _v11 = _v0.b;
					return 'UPDATE…';
			}
		}
	});
var $author$project$Update$View$offerText = F2(
	function (mode, comparison) {
		var _v0 = _Utils_Tuple2(mode, comparison);
		if (_v0.a === 1) {
			var _v1 = _v0.a;
			return 'For a unit sitting in update mode (its screen dark after a stopped update). Can\'t tell which version this unit had: in update mode it can\'t say. This writes the release\'s firmware to it, then finishes the install once it restarts.';
		} else {
			switch (_v0.b) {
				case 0:
					var _v2 = _v0.a;
					var _v3 = _v0.b;
					return 'An update is ready.';
				case 1:
					var _v4 = _v0.a;
					var _v5 = _v0.b;
					return 'Another build of the same version is ready.';
				case 2:
					var _v6 = _v0.a;
					var _v7 = _v0.b;
					return 'This unit already runs this version. You can reinstall it.';
				case 3:
					var _v8 = _v0.a;
					var _v9 = _v0.b;
					return 'These files are OLDER than what the unit runs. Installing them is a downgrade.';
				default:
					var _v10 = _v0.a;
					var _v11 = _v0.b;
					return 'The unit didn\'t say its version.';
			}
		}
	});
var $author$project$Update$View$ready = F3(
	function (fields, unit, rel) {
		return A2(
			$elm$core$List$cons,
			function () {
				var _v0 = fields.eq;
				if (_v0 === 1) {
					return A2($author$project$Update$View$fact, 'THIS UNIT', 'UNKNOWN (IN UPDATE MODE)');
				} else {
					return A2(
						$author$project$Update$View$fact,
						'THIS UNIT',
						$author$project$Update$View$showVersion(unit.fk));
				}
			}(),
			function () {
				switch (rel.$) {
					case 0:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Reading the files…')
							]);
					case 2:
						var why = rel.a;
						return _List_fromArray(
							[
								A2($author$project$Update$View$fact, 'LATEST', 'NOT FOUND'),
								$author$project$Update$View$say(why + '.'),
								$author$project$Update$View$say('Choose the release\'s files instead: CHIMERA.BIN, CHIMERA.BK2 and SHA256SUMS, all three at once.'),
								$author$project$Update$View$buttons(
								_List_fromArray(
									[
										A2($author$project$Update$View$btn, 'CHOOSE FILES…', $author$project$Update$Types$Choose),
										A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
									]))
							]);
					default:
						var release = rel.a;
						return A2(
							$elm$core$List$cons,
							A2(
								$author$project$Update$View$fact,
								function () {
									var _v2 = release.dB;
									if (!_v2) {
										return 'LATEST';
									} else {
										return 'CHOSEN FILES';
									}
								}(),
								$author$project$Update$View$showVersion(
									$elm$core$Maybe$Just(release.b5))),
							(fields.e4 || (!_Utils_eq(unit.dy, $elm$core$Maybe$Nothing))) ? _List_fromArray(
								[
									$author$project$Update$View$say(
									A2(
										$author$project$Update$View$offerText,
										fields.eq,
										A2($author$project$Update$Read$offer, unit, release))),
									$author$project$Update$View$buttons(
									_List_fromArray(
										[
											A2(
											$author$project$Update$View$btn,
											A2(
												$author$project$Update$View$offerButton,
												fields.eq,
												A2($author$project$Update$Read$offer, unit, release)),
											$author$project$Update$Types$Start),
											A2($author$project$Update$View$btn, 'CHOOSE FILES…', $author$project$Update$Types$Choose),
											A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
										]))
								]) : _List_fromArray(
								[
									$author$project$Update$View$say('USE CHROME OR EDGE: this browser can\'t reach the unit\'s update mode (no WebUSB). Firefox and Safari can\'t update the unit.'),
									$author$project$Update$View$buttons(
									_List_fromArray(
										[
											A2($author$project$Update$View$btn, 'CHOOSE FILES…', $author$project$Update$Types$Choose),
											A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
										]))
								]));
				}
			}());
	});
var $author$project$Update$View$runningText = F2(
	function (windows, run) {
		switch (run.$) {
			case 0:
				switch (run.a.$) {
					case 12:
						return A2(
							$elm$core$List$cons,
							$author$project$Update$View$say('The unit is in update mode (its screen goes dark). The browser asks which device to use: press CHOOSE UPDATE DEVICE and pick STM32 BOOTLOADER.'),
							_Utils_ap(
								windows ? _List_fromArray(
									[
										$author$project$Update$View$say('On Windows, if STM32 BOOTLOADER isn\'t in the list, it needs a driver once: CANCEL shows the steps.')
									]) : _List_Nil,
								_List_fromArray(
									[
										$author$project$Update$View$buttons(
										_List_fromArray(
											[
												A2($author$project$Update$View$btn, 'CHOOSE UPDATE DEVICE', $author$project$Update$Types$Pick),
												A2($author$project$Update$View$btn, 'CANCEL', $author$project$Update$Types$Cancel)
											]))
									])));
					case 0:
						var _v1 = run.a;
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					case 5:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					case 1:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					case 2:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Saving the project…')
							]);
					case 3:
						var _v2 = run.a;
						return _List_fromArray(
							[
								$author$project$Update$View$say('Reloading the project as last saved…')
							]);
					case 4:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Waiting for the unit to finish with the card…')
							]);
					case 6:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					case 7:
						var _v3 = run.a;
						return _List_fromArray(
							[
								$author$project$Update$View$say('The unit may be updating itself: don\'t power it off or unplug it.')
							]);
					case 8:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					case 9:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					case 10:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					default:
						return _List_fromArray(
							[
								$author$project$Update$View$say('THE UNIT RESTARTED INSTEAD OF ENTERING UPDATE MODE. Nothing has been written: it still plays.'),
								$author$project$Update$View$say('Behind bootloader 1.10 or 1.11, Chimera 0.4.1 can\'t enter update mode itself: turn the unit off, hold MENU while turning it on, press button 2 (DFU Mode), then choose the device.'),
								$author$project$Update$View$say('Once its screen is dark, press CHOOSE UPDATE DEVICE and pick STM32 BOOTLOADER.'),
								$author$project$Update$View$buttons(
								_List_fromArray(
									[
										A2($author$project$Update$View$btn, 'CHOOSE UPDATE DEVICE', $author$project$Update$Types$Pick),
										A2($author$project$Update$View$btn, 'CANCEL', $author$project$Update$Types$Cancel)
									]))
							]);
				}
			case 1:
				return _List_fromArray(
					[
						$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
					]);
			default:
				switch (run.b.$) {
					case 1:
						var _v4 = run.b;
						return _List_fromArray(
							[
								$author$project$Update$View$say('The unit may be updating itself: don\'t power it off or unplug it. It writes its firmware, restarts and installs bank 2, then comes back here by itself (up to three minutes).')
							]);
					case 0:
						var _v5 = run.b;
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					case 2:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					case 3:
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					case 4:
						var _v6 = run.b;
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
					default:
						var _v7 = run.b;
						return _List_fromArray(
							[
								$author$project$Update$View$say('Don\'t unplug the unit or power it off.')
							]);
				}
		}
	});
var $author$project$Update$View$percent = function (pr) {
	return (pr.am <= 0) ? 0 : A2($elm$core$Basics$min, 100, ((pr.au * 100) / pr.am) | 0);
};
var $author$project$Update$View$stages = F3(
	function (self, release, run) {
		var selfAt = function (dfuAt) {
			return (!self) ? dfuAt : ((!dfuAt) ? 0 : ((dfuAt < 4) ? 1 : 2));
		};
		var pct = function () {
			switch (run.$) {
				case 1:
					var progress = run.b;
					return $elm$core$Maybe$Just(progress);
				case 0:
					switch (run.a.$) {
						case 5:
							var progress = run.a.a;
							return $elm$core$Maybe$Just(progress);
						case 6:
							var progress = run.a.a;
							return $elm$core$Maybe$Just(progress);
						case 1:
							return $elm$core$Maybe$Nothing;
						case 2:
							return $elm$core$Maybe$Nothing;
						case 3:
							var _v6 = run.a;
							return $elm$core$Maybe$Nothing;
						case 4:
							return $elm$core$Maybe$Nothing;
						case 7:
							var _v7 = run.a;
							return $elm$core$Maybe$Nothing;
						case 0:
							var _v8 = run.a;
							return $elm$core$Maybe$Nothing;
						case 8:
							return $elm$core$Maybe$Nothing;
						case 9:
							return $elm$core$Maybe$Nothing;
						case 10:
							return $elm$core$Maybe$Nothing;
						case 11:
							return $elm$core$Maybe$Nothing;
						default:
							return $elm$core$Maybe$Nothing;
					}
				default:
					switch (run.b.$) {
						case 2:
							var progress = run.b.a;
							return $elm$core$Maybe$Just(progress);
						case 0:
							var _v9 = run.b;
							return $elm$core$Maybe$Nothing;
						case 1:
							var _v10 = run.b;
							return $elm$core$Maybe$Nothing;
						case 3:
							return $elm$core$Maybe$Nothing;
						case 4:
							var _v11 = run.b;
							return $elm$core$Maybe$Nothing;
						default:
							var _v12 = run.b;
							return $elm$core$Maybe$Nothing;
					}
			}
		}();
		var names = self ? _List_fromArray(
			[
				'CHECKING',
				'INSTALLING ' + $author$project$Update$View$showVersion(
				$elm$core$Maybe$Just(release.b5)),
				'RESTARTING · INSTALLING BANK 2'
			]) : _List_fromArray(
			['CHECKING', 'COPYING BANK 2', 'RESTARTING INTO UPDATE MODE', 'WRITING FIRMWARE', 'INSTALLING']);
		var at = selfAt(
			function () {
				switch (run.$) {
					case 0:
						switch (run.a.$) {
							case 0:
								var _v2 = run.a;
								return 0;
							case 1:
								return 0;
							case 2:
								return 0;
							case 3:
								var _v3 = run.a;
								return 0;
							case 4:
								return 0;
							case 5:
								return 1;
							case 6:
								return 1;
							case 7:
								var _v4 = run.a;
								return 1;
							case 8:
								return 2;
							case 9:
								return 2;
							case 10:
								return 2;
							case 11:
								return 2;
							default:
								return 2;
						}
					case 1:
						return 3;
					default:
						return 4;
				}
			}());
		return A2(
			$elm$html$Html$ol,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('ustages')
				]),
			A2(
				$elm$core$List$indexedMap,
				F2(
					function (idx, name) {
						return A2(
							$elm$html$Html$li,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class(
									(_Utils_cmp(idx, at) < 0) ? 'done' : (_Utils_eq(idx, at) ? 'now' : 'todo')),
									A2(
									$elm$html$Html$Attributes$attribute,
									'aria-current',
									_Utils_eq(idx, at) ? 'step' : 'false')
								]),
							A2(
								$elm$core$List$cons,
								$elm$html$Html$text(name),
								function () {
									var _v0 = _Utils_Tuple2(
										_Utils_eq(idx, at),
										pct);
									if (_v0.a && (!_v0.b.$)) {
										var pr = _v0.b.a;
										return _List_fromArray(
											[
												A2(
												$elm$html$Html$span,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('pct')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(
														' ' + ($elm$core$String$fromInt(
															$author$project$Update$View$percent(pr)) + ' %'))
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('ubar')
													]),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																A2(
																$elm$html$Html$Attributes$style,
																'width',
																$elm$core$String$fromInt(
																	$author$project$Update$View$percent(pr)) + '%')
															]),
														_List_Nil)
													]))
											]);
									} else {
										return _List_Nil;
									}
								}()));
					}),
				names));
	});
var $author$project$Update$View$body = function (fields) {
	var _v0 = fields.b;
	switch (_v0.$) {
		case 0:
			return _List_fromArray(
				[
					$author$project$Update$View$say('Checking the unit…')
				]);
		case 1:
			return _List_fromArray(
				[
					$author$project$Update$View$say('Checking the unit and the latest release…')
				]);
		case 9:
			return _List_fromArray(
				[
					$author$project$Update$View$say('The unit isn\'t connected. Connect it, then press UPDATE again.'),
					$author$project$Update$View$buttons(
					_List_fromArray(
						[
							A2($author$project$Update$View$btn, 'CLOSE', $author$project$Update$Types$Close)
						]))
				]);
		case 10:
			return _List_fromArray(
				[
					$author$project$Update$View$say('Back to the editor…')
				]);
		case 3:
			var unit = _v0.a;
			return _List_fromArray(
				[
					A2(
					$author$project$Update$View$fact,
					'THIS UNIT',
					$author$project$Update$View$showVersion(unit.fk)),
					$author$project$Update$View$say('Choose CHIMERA.BIN, CHIMERA.BK2 and SHA256SUMS, all three at once…')
				]);
		case 2:
			var unit = _v0.a;
			var rel = _v0.b;
			return A3($author$project$Update$View$ready, fields, unit, rel);
		case 4:
			var unit = _v0.a;
			var release = _v0.b;
			return A3($author$project$Update$View$confirm, fields, unit, release);
		case 5:
			var unit = _v0.a;
			var release = _v0.b;
			var run = _v0.c;
			return A2(
				$elm$core$List$cons,
				A2($author$project$Update$View$change, unit, release),
				A2(
					$elm$core$List$cons,
					A3(
						$author$project$Update$View$stages,
						!_Utils_eq(unit.dy, $elm$core$Maybe$Nothing),
						release,
						run),
					A2($author$project$Update$View$runningText, fields.e7, run)));
		case 6:
			var was = _v0.a;
			var release = _v0.b;
			var now = _v0.c;
			return _List_fromArray(
				[
					A2(
					$author$project$Update$View$fact,
					'UPDATED',
					$author$project$Update$View$showVersion(was.fk) + (' → ' + $author$project$Update$View$showVersion(now.fk))),
					$author$project$Update$View$say(
					'Done. The unit runs ' + ($author$project$Update$View$showVersion(
						$elm$core$Maybe$Just(release.b5)) + '.')),
					$author$project$Update$View$buttons(
					_List_fromArray(
						[
							A2($author$project$Update$View$btn, 'BACK TO THE EDITOR', $author$project$Update$Types$Close)
						]))
				]);
		case 7:
			var unit = _v0.a;
			var release = _v0.b;
			var failure = _v0.c;
			return A2(
				$elm$core$List$cons,
				A2($author$project$Update$View$change, unit, release),
				A4($author$project$Update$View$failedBefore, fields.e7, fields.e4, unit, failure));
		default:
			var unit = _v0.a;
			var release = _v0.b;
			var failure = _v0.d;
			return A2(
				$elm$core$List$cons,
				A2($author$project$Update$View$change, unit, release),
				A2(
					$author$project$Update$View$failedAfter,
					!_Utils_eq(unit.dy, $elm$core$Maybe$Nothing),
					failure));
	}
};
var $author$project$Update$View$runTitle = F2(
	function (release, run) {
		switch (run.$) {
			case 0:
				switch (run.a.$) {
					case 0:
						var _v1 = run.a;
						return 'CHECKING';
					case 1:
						return 'CHECKING';
					case 2:
						return 'SAVING THE PROJECT';
					case 3:
						var _v2 = run.a;
						return 'DROPPING THE CHANGES';
					case 4:
						return 'CHECKING';
					case 5:
						return 'COPYING BANK 2';
					case 6:
						return 'INSTALLING ' + $author$project$Update$View$showVersion(
							$elm$core$Maybe$Just(release.b5));
					case 7:
						var _v3 = run.a;
						return 'INSTALLING ' + $author$project$Update$View$showVersion(
							$elm$core$Maybe$Just(release.b5));
					case 8:
						return 'RESTARTING INTO UPDATE MODE';
					case 9:
						return 'RESTARTING INTO UPDATE MODE';
					case 10:
						return 'RESTARTING INTO UPDATE MODE';
					case 11:
						return 'ENTER UPDATE MODE BY HAND';
					default:
						return 'CHOOSE THE UPDATE DEVICE';
				}
			case 1:
				return 'WRITING FIRMWARE';
			default:
				switch (run.b.$) {
					case 2:
						return 'COPYING BANK 2';
					case 0:
						var _v4 = run.b;
						return 'INSTALLING';
					case 1:
						var _v5 = run.b;
						return 'RESTARTING · INSTALLING BANK 2';
					case 3:
						return 'INSTALLING';
					case 4:
						var _v6 = run.b;
						return 'INSTALLING';
					default:
						var _v7 = run.b;
						return 'INSTALLING';
				}
		}
	});
var $author$project$Update$View$meta = function (stage) {
	switch (stage.$) {
		case 0:
			return 'CHECKING';
		case 1:
			return 'CHECKING';
		case 2:
			return 'READY';
		case 3:
			return 'READY';
		case 4:
			return 'READY';
		case 5:
			var release = stage.b;
			var run = stage.c;
			return A2($author$project$Update$View$runTitle, release, run);
		case 6:
			return 'DONE';
		case 7:
			return 'STOPPED';
		case 8:
			return 'STOPPED';
		case 9:
			return 'NOT CONNECTED';
		default:
			return 'CLOSING';
	}
};
var $author$project$Update$View$view = F4(
	function (pageMsg, toMsg, page, _v0) {
		var fields = _v0;
		return A3(
			$author$project$Ui$Page$view,
			pageMsg,
			page,
			A2(
				$author$project$Ui$Page$modules,
				_List_fromArray(
					[
						A2(
						$author$project$Ui$Module$body,
						_List_fromArray(
							[
								A2(
								$elm$html$Html$map,
								toMsg,
								A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('upd')
										]),
									$author$project$Update$View$body(fields)))
							]),
						$author$project$Ui$Module$full(
							A2($author$project$Ui$Module$new, 16, 'UPDATE')))
					]),
				A2(
					$author$project$Ui$Page$link,
					$author$project$Ui$Page$Linked('UNIT · UPDATE'),
					A2(
						$author$project$Ui$Page$meta,
						$author$project$Update$View$meta(fields.b),
						$author$project$Ui$Page$new('UPDATE')))));
	});
var $author$project$Model$Connect = function (a) {
	return {$: 6, a: a};
};
var $author$project$View$EnginePage$OpenStuck = {$: 11};
var $author$project$View$EnginePage$Unit = function (a) {
	return {$: 6, a: a};
};
var $author$project$Model$ViaUnit = 0;
var $author$project$Links$downloadUrl = 'https://joegiralt.github.io/chimera-releases/install';
var $author$project$Model$download = function (m) {
	var _v0 = m.b;
	_v0$2:
	while (true) {
		if (_v0.$ === 5) {
			switch (_v0.a.$) {
				case 1:
					return $elm$core$Maybe$Just($author$project$Links$downloadUrl);
				case 2:
					var n = _v0.a.a;
					return (_Utils_cmp(n, $author$project$Protocol$supported) < 0) ? $elm$core$Maybe$Just($author$project$Links$downloadUrl) : $elm$core$Maybe$Nothing;
				default:
					break _v0$2;
			}
		} else {
			break _v0$2;
		}
	}
	return $elm$core$Maybe$Nothing;
};
var $author$project$Ui$Module$note = F2(
	function (s, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{$7: s});
	});
var $author$project$Transport$linkText = function (l) {
	switch (l) {
		case 0:
			return $elm$core$Maybe$Nothing;
		case 1:
			return $elm$core$Maybe$Just('THE PORT IS IN USE (CLOSE chimera-usb.py)');
		case 2:
			return $elm$core$Maybe$Just('THE SIMULATOR IS NOT RUNNING (just editor-sim)');
		case 3:
			return $elm$core$Maybe$Just('THE UNIT WAS DISCONNECTED');
		default:
			return $elm$core$Maybe$Just('USE CHROME, EDGE OR ANOTHER CHROMIUM BROWSER: THIS ONE CAN\'T REACH THE UNIT');
	}
};
var $author$project$Model$needsNewer = 'THIS EDITOR NEEDS CHIMERA 0.4 OR LATER.';
var $author$project$Model$stageNotice = function (m) {
	var _v0 = m.b;
	_v0$3:
	while (true) {
		switch (_v0.$) {
			case 5:
				switch (_v0.a.$) {
					case 0:
						var _v1 = _v0.a;
						return $elm$core$Maybe$Just('UPDATE THE EDITOR');
					case 1:
						switch (_v0.a.a.$) {
							case 1:
								var v = _v0.a.a.a;
								return $elm$core$Maybe$Just(
									$author$project$Model$needsNewer + (' THIS UNIT IS RUNNING ' + ($elm$core$String$toUpper(v) + '.')));
							case 0:
								if (!_v0.a.a.a.$) {
									var v = _v0.a.a.a.a;
									return $elm$core$Maybe$Just(
										$author$project$Model$needsNewer + (' THIS UNIT IS RUNNING ' + ($elm$core$String$toUpper(v) + '.')));
								} else {
									break _v0$3;
								}
							default:
								break _v0$3;
						}
					case 2:
						var n = _v0.a.a;
						return (_Utils_cmp(n, $author$project$Protocol$supported) > 0) ? $elm$core$Maybe$Just(
							'UPDATE THE EDITOR: THE UNIT SPEAKS PROTOCOL ' + ($elm$core$String$fromInt(n) + (', THIS EDITOR ' + $elm$core$String$fromInt($author$project$Protocol$supported)))) : $elm$core$Maybe$Just($author$project$Model$needsNewer);
					case 3:
						var t = _v0.a.a;
						return $elm$core$Maybe$Just('THE UNIT REFUSED: ' + t);
					case 4:
						var _v2 = _v0.a;
						return $elm$core$Maybe$Just('THE UNIT STOPPED ANSWERING');
					case 5:
						var _v3 = _v0.a;
						return $elm$core$Maybe$Just('THE UNIT\'S ANSWER IS TOO LARGE FOR ONE READ');
					case 6:
						if (!_v0.a.b.$) {
							var _v4 = _v0.a;
							var s = _v4.a;
							var l = _v4.b.a;
							return $elm$core$Maybe$Just(
								'THE UNIT\'S ' + ($author$project$Protocol$schemaToken(s) + (' SCHEMA HAS A LINE THIS EDITOR CAN\'T READ: ' + l)));
						} else {
							var _v5 = _v0.a;
							var s = _v5.a;
							var _v6 = _v5.b;
							var said = _v6.a;
							var read_ = _v6.b;
							return $elm$core$Maybe$Just(
								'THE UNIT\'S ' + ($author$project$Protocol$schemaToken(s) + (' SCHEMA IS NOT THE TEXT ITS HASH NAMES: ' + ($author$project$Hash$toHex(said) + (', READ ' + $author$project$Hash$toHex(read_))))));
						}
					default:
						if (!_v0.a.a.$) {
							var n = _v0.a.a.a;
							return $elm$core$Maybe$Just('THE UNIT NAMED PART ' + (n + ': THIS EDITOR KNOWS PARTS 1 TO 6'));
						} else {
							var e = _v0.a.a.a;
							return $elm$core$Maybe$Just('THE UNIT NAMED AN ENGINE THIS EDITOR DOESN\'T KNOW: ' + (e + '. UPDATE THE EDITOR'));
						}
				}
			case 0:
				return $elm$core$Maybe$Nothing;
			case 1:
				return $elm$core$Maybe$Nothing;
			case 2:
				return $elm$core$Maybe$Nothing;
			case 3:
				return $elm$core$Maybe$Nothing;
			default:
				return $elm$core$Maybe$Nothing;
		}
	}
	return $elm$core$Maybe$Just($author$project$Model$needsNewer);
};
var $author$project$Model$notice = function (m) {
	var _v0 = m.f_;
	if (!_v0.$) {
		var l = _v0.a;
		return (!(!l)) ? $author$project$Transport$linkText(l) : $author$project$Model$stageNotice(m);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Model$SeenNotices = {$: 17};
var $author$project$Protocol$sketch = function (c) {
	var value = function (v) {
		switch (v.$) {
			case 0:
				var n = v.a;
				return $elm$core$String$fromFloat(n);
			case 1:
				var n = v.a;
				return n;
			default:
				var i = v.a;
				return '#' + $elm$core$String$fromInt(i);
		}
	};
	switch (c.$) {
		case 4:
			var a = c.a;
			var v = c.b;
			return 'ed set ' + ($author$project$Addr$key(a) + (' ' + value(v)));
		case 3:
			var a = c.a;
			return 'ed get ' + $author$project$Addr$key(a);
		case 13:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed map',
				$author$project$Protocol$encode(c));
		case 11:
			var n = c.a;
			return 'ed project saveas ' + n;
		case 0:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed hello',
				$author$project$Protocol$encode(c));
		case 1:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed schema',
				$author$project$Protocol$encode(c));
		case 2:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed describe',
				$author$project$Protocol$encode(c));
		case 5:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed since',
				$author$project$Protocol$encode(c));
		case 6:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed part',
				$author$project$Protocol$encode(c));
		case 7:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed route',
				$author$project$Protocol$encode(c));
		case 8:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed projects',
				$author$project$Protocol$encode(c));
		case 9:
			return 'status';
		case 10:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed project save',
				$author$project$Protocol$encode(c));
		case 12:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed project load',
				$author$project$Protocol$encode(c));
		default:
			return A2(
				$elm$core$Maybe$withDefault,
				'ed orbit',
				$author$project$Protocol$encode(c));
	}
};
var $author$project$Model$noticeText = function (n) {
	switch (n.$) {
		case 0:
			var r = n.a;
			var _v1 = A2($elm$core$Maybe$andThen, $author$project$Protocol$encode, r.bg);
			if (!_v1.$) {
				var sent = _v1.a;
				return 'THE UNIT REFUSED ' + (sent + (': ' + r.aY));
			} else {
				return 'THE UNIT REFUSED: ' + r.aY;
			}
		case 1:
			var raw = n.a;
			return 'THE UNIT SAID A LINE THIS EDITOR CAN\'T READ: ' + raw;
		case 2:
			var c = n.a;
			return 'THE EDITOR COULD NOT WRITE ' + ($author$project$Protocol$sketch(c) + ' AS A LINE THE UNIT READS: NOT SENT');
		case 3:
			var l = n.a;
			return 'THE LINK DROPPED A LINE: ' + l;
		case 4:
			var c = n.a;
			return 'THE UNIT DID NOT ANSWER ' + ($author$project$Protocol$sketch(c) + ', SENT TWICE: GIVEN UP');
		case 5:
			var c = n.a;
			return 'THE UNIT WAS BUSY FOR ' + ($author$project$Protocol$sketch(c) + (', ASKED ' + ($elm$core$String$fromInt($author$project$Flow$busyTries) + ' TIMES: GIVEN UP')));
		case 8:
			var a = n.a;
			return 'THE TURN OF ' + ($author$project$Addr$key(a) + (' WAS NOT SENT: THE UNIT\'S PAGE HAS NO ' + ($author$project$Addr$key(a) + ' NOW')));
		case 9:
			var what = n.a;
			return 'THE TURN OF ' + (what + ' WAS NOT SENT: THE BOX TOOK ANOTHER PART');
		case 7:
			var count = n.a;
			return (count >= 31) ? 'THE UNIT REFUSED AT LEAST 31 MORE EDITS' : ('THE UNIT REFUSED ' + ($elm$core$String$fromInt(count) + ' MORE EDITS'));
		case 6:
			var c = n.a;
			return A2(
				$elm$core$String$startsWith,
				'ed route ',
				$author$project$Protocol$sketch(c)) ? ('THE UNIT DID NOT TAKE ' + ($author$project$Protocol$sketch(c) + ': THE ROUTE IS AS IT WAS, AND NAMED NO REFUSAL (IT NAMES ONLY ITS NEWEST)')) : ('THE UNIT DID NOT TAKE ' + ($author$project$Protocol$sketch(c) + ': IT KEPT ITS VALUE, AND NAMED NO REFUSAL (IT NAMES ONLY ITS NEWEST)'));
		default:
			var why = n.a;
			return why;
	}
};
var $author$project$Model$notices = function (m) {
	return m.P;
};
var $author$project$Model$noticesLost = function (m) {
	return m.aw;
};
var $author$project$View$EnginePage$saidModule = function (m) {
	if ($elm$core$List$isEmpty(
		$author$project$Model$notices(m))) {
		return _List_Nil;
	} else {
		var lost = ($author$project$Model$noticesLost(m) > 0) ? _List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text(
						'AND ' + ($elm$core$String$fromInt(
							$author$project$Model$noticesLost(m)) + ' MORE NO LONGER KEPT'))
					]))
			]) : _List_Nil;
		var line = function (k) {
			return A2(
				$elm$html$Html$div,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text(
						$author$project$Model$noticeText(k.a7)),
						$elm$html$Html$text(
						(k.dJ > 1) ? (' ×' + $elm$core$String$fromInt(k.dJ)) : '')
					]));
		};
		return _List_fromArray(
			[
				A2(
				$author$project$Ui$Module$body,
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('said')
							]),
						_Utils_ap(
							A2(
								$elm$core$List$map,
								line,
								$author$project$Model$notices(m)),
							_Utils_ap(
								lost,
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('connect')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$button,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('hbtn'),
														$elm$html$Html$Events$onClick(
														$author$project$View$EnginePage$Unit($author$project$Model$SeenNotices))
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('SEEN')
													]))
											]))
									]))))
					]),
				$author$project$Ui$Module$full(
					A2($author$project$Ui$Module$new, 16, 'THE UNIT SAID')))
			]);
	}
};
var $author$project$View$EnginePage$connectPage = F2(
	function (m, s) {
		var says = function () {
			var _v1 = $author$project$Model$notice(m);
			if (!_v1.$) {
				var n = _v1.a;
				return n;
			} else {
				return _Utils_eq(
					m.f_,
					$elm$core$Maybe$Just(0)) ? 'READING THE UNIT' : 'NOT CONNECTED';
			}
		}();
		return A3(
			$author$project$Ui$Page$view,
			$author$project$View$EnginePage$PageMsg,
			s.bM,
			A2(
				$author$project$Ui$Page$modules,
				_Utils_ap(
					$author$project$View$EnginePage$saidModule(m),
					_List_fromArray(
						[
							A2(
							$author$project$Ui$Module$body,
							A2(
								$elm$core$List$cons,
								A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('connect')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('hbtn'),
													$elm$html$Html$Events$onClick(
													$author$project$View$EnginePage$Unit(
														$author$project$Model$Connect(0)))
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('CONNECT UNIT')
												])),
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('hbtn'),
													$elm$html$Html$Events$onClick(
													$author$project$View$EnginePage$Unit(
														$author$project$Model$Connect(1)))
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('CONNECT SIMULATOR')
												]))
										])),
								A2(
									$elm$core$List$cons,
									A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('connect')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$button,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('hbtn'),
														$elm$html$Html$Events$onClick($author$project$View$EnginePage$OpenStuck)
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('UNIT STUCK IN UPDATE MODE? FINISH THE UPDATE')
													]))
											])),
									function () {
										var _v0 = $author$project$Model$download(m);
										if (!_v0.$) {
											var url = _v0.a;
											return _Utils_ap(
												(_Utils_eq(
													m.gD,
													$elm$core$Maybe$Just(0)) && _Utils_eq(
													m.f_,
													$elm$core$Maybe$Just(0))) ? _List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('connect')
															]),
														_List_fromArray(
															[
																A2(
																$elm$html$Html$button,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('hbtn'),
																		$elm$html$Html$Events$onClick($author$project$View$EnginePage$OpenUpdate)
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('UPDATE THIS UNIT')
																	]))
															]))
													]) : _List_Nil,
												_List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('download')
															]),
														_List_fromArray(
															[
																A2(
																$elm$html$Html$a,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$href(url),
																		$elm$html$Html$Attributes$target('_blank'),
																		$elm$html$Html$Attributes$rel('noopener')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('DOWNLOAD CHIMERA 0.4 OR LATER')
																	])),
																$elm$html$Html$text(
																' ' + A3($elm$core$String$replace, 'https://', '', url))
															]))
													]));
										} else {
											return _List_Nil;
										}
									}())),
							A2(
								$author$project$Ui$Module$note,
								says,
								A2($author$project$Ui$Module$new, 16, 'UNIT')))
						])),
				A2(
					$author$project$Ui$Page$meta,
					says,
					$author$project$Ui$Page$new('CHIMERA'))));
	});
var $author$project$View$EnginePage$PadMsg = function (a) {
	return {$: 4, a: a};
};
var $author$project$Protocol$pageLabel = function (_v0) {
	var l = _v0;
	return l;
};
var $author$project$Layout$Shared$labelOf = F3(
	function (pg, pn, p) {
		var _v0 = _Utils_Tuple2(
			pn.e2,
			$elm$core$String$toList(p.ek));
		if (((((((_v0.a.$ === 1) && _v0.b.b) && ('O' === _v0.b.a)) && _v0.b.b.b) && ('P' === _v0.b.b.a)) && _v0.b.b.b.b) && (!_v0.b.b.b.b.b)) {
			var _v1 = _v0.a;
			var _v2 = _v0.b;
			var _v3 = _v2.b;
			var _v4 = _v3.b;
			var d = _v4.a;
			return ((d >= '1') && (d <= '6')) ? $author$project$Protocol$pageLabel(pg.ek) : p.ek;
		} else {
			return p.ek;
		}
	});
var $author$project$Layout$Shared$active = F2(
	function (sch, variants) {
		var shown = $author$project$Schema$panelShown(variants);
		var keep = F2(
			function (_v3, _v4) {
				var generic = _v3.a;
				var item = _v3.b;
				var order = _v4.a;
				var best = _v4.b;
				var k = $author$project$Addr$key(item.bN.cQ);
				var _v1 = A2($elm$core$Dict$get, k, best);
				if (_v1.$ === 1) {
					return _Utils_Tuple2(
						_Utils_ap(
							order,
							_List_fromArray(
								[k])),
						A3(
							$elm$core$Dict$insert,
							k,
							_Utils_Tuple2(generic, item),
							best));
				} else {
					var _v2 = _v1.a;
					var heldGeneric = _v2.a;
					return (heldGeneric && (!generic)) ? _Utils_Tuple2(
						order,
						A3(
							$elm$core$Dict$insert,
							k,
							_Utils_Tuple2(generic, item),
							best)) : _Utils_Tuple2(order, best);
				}
			});
		var _v0 = A3(
			$elm$core$List$foldl,
			keep,
			_Utils_Tuple2(_List_Nil, $elm$core$Dict$empty),
			A2(
				$elm$core$List$concatMap,
				function (pg) {
					return A2(
						$elm$core$List$concatMap,
						function (pn) {
							return A2(
								$elm$core$List$map,
								function (p) {
									return _Utils_Tuple2(
										_Utils_eq(pn.e2, $elm$core$Maybe$Nothing),
										{
											ek: A3($author$project$Layout$Shared$labelOf, pg, pn, p),
											bN: p
										});
								},
								pn.gf);
						},
						A2($elm$core$List$filter, shown, pg.ge));
				},
				$author$project$Schema$pages(sch)));
		var keys = _v0.a;
		var chosen = _v0.b;
		return A2(
			$elm$core$List$filterMap,
			function (k) {
				return A2(
					$elm$core$Maybe$map,
					$elm$core$Tuple$second,
					A2($elm$core$Dict$get, k, chosen));
			},
			keys);
	});
var $author$project$Ui$PadStrip$Config = $elm$core$Basics$identity;
var $author$project$Ui$PadStrip$icons = F2(
	function (f, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{c7: f});
	});
var $author$project$Layout$Shared$index = function (items) {
	return $elm$core$Dict$fromList(
		A2(
			$elm$core$List$map,
			function (i) {
				return _Utils_Tuple2(
					$author$project$Addr$key(i.bN.cQ),
					i);
			},
			items));
};
var $author$project$Ui$Pad$Pad1 = 0;
var $author$project$Ui$Pad$Pad10 = 9;
var $author$project$Ui$Pad$Pad11 = 10;
var $author$project$Ui$Pad$Pad12 = 11;
var $author$project$Ui$Pad$Pad2 = 1;
var $author$project$Ui$Pad$Pad3 = 2;
var $author$project$Ui$Pad$Pad4 = 3;
var $author$project$Ui$Pad$Pad5 = 4;
var $author$project$Ui$Pad$Pad6 = 5;
var $author$project$Ui$Pad$Pad7 = 6;
var $author$project$Ui$Pad$Pad8 = 7;
var $author$project$Ui$Pad$Pad9 = 8;
var $author$project$Ui$Pad$all = _List_fromArray(
	[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
var $author$project$Layout$Page$PadDrawn = F2(
	function (a, b) {
		return {$: 8, a: a, b: b};
	});
var $author$project$Layout$Page$PadFx = 4;
var $author$project$Addr$EnvBlock = function (a) {
	return {$: 4, a: a};
};
var $author$project$Layout$Page$EnvPage = function (a) {
	return {$: 6, a: a};
};
var $author$project$Ui$Chip$Envelopes = 9;
var $author$project$Layout$Shared$Auto = 0;
var $author$project$Layout$Shared$auto = function (a) {
	return {cQ: a, ar: 0};
};
var $author$project$Layout$Shared$AsFader = 3;
var $author$project$Layout$Shared$fader = function (a) {
	return {cQ: a, ar: 3};
};
var $author$project$Layout$Shared$Group = F2(
	function (title, slots) {
		return {cF: slots, b1: title};
	});
var $author$project$Layout$Shared$group = $author$project$Layout$Shared$Group;
var $author$project$Layout$Shared$AsKnob = 1;
var $author$project$Layout$Shared$knob = function (a) {
	return {cQ: a, ar: 1};
};
var $author$project$Layout$Shared$Half = 0;
var $author$project$Layout$Shared$Module = $elm$core$Basics$identity;
var $author$project$Layout$Shared$module_ = F2(
	function (c, t) {
		return {cV: c, by: _List_Nil, aM: _List_Nil, cm: _List_Nil, $7: '', cC: $elm$core$Maybe$Nothing, dC: 0, b1: t};
	});
var $author$project$Layout$Shared$Band = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Layout$Page$Drawn = function (a) {
	return {$: 0, a: a};
};
var $author$project$Layout$Shared$ScreenAt = $elm$core$Basics$identity;
var $author$project$Ui$Screen$Tall = 1;
var $author$project$Layout$Shared$tall = function (page) {
	return {
		aG: A2($author$project$Layout$Shared$Band, 1, $elm$core$Maybe$Nothing),
		bz: $elm$core$Maybe$Nothing,
		bM: $author$project$Layout$Page$Drawn(page),
		bc: _List_Nil
	};
};
var $author$project$Layout$Shared$withGroups = F2(
	function (gs, _v0) {
		var m = _v0;
		return _Utils_update(
			m,
			{aM: gs});
	});
var $author$project$Layout$Shared$withHeader = F2(
	function (h, _v0) {
		var m = _v0;
		return _Utils_update(
			m,
			{cm: h});
	});
var $author$project$Layout$Shared$withScreen = F2(
	function (s, _v0) {
		var m = _v0;
		return _Utils_update(
			m,
			{
				cC: $elm$core$Maybe$Just(s)
			});
	});
var $author$project$Layout$Shared$envelope = function (e) {
	var a = $author$project$Addr$named(
		$author$project$Addr$EnvBlock(e));
	return A2(
		$author$project$Layout$Shared$withGroups,
		_List_fromArray(
			[
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$fader(
						a('ATK')),
						$author$project$Layout$Shared$fader(
						a('H')),
						$author$project$Layout$Shared$fader(
						a('DEC')),
						$author$project$Layout$Shared$fader(
						a('SUS')),
						$author$project$Layout$Shared$fader(
						a('REL'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$fader(
						a('RISE')),
						$author$project$Layout$Shared$fader(
						a('FALL')),
						$author$project$Layout$Shared$knob(
						a('SHAPE'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$auto(
						a('MODE')),
						$author$project$Layout$Shared$auto(
						a('FORM')),
						$author$project$Layout$Shared$auto(
						a('SPEED')),
						$author$project$Layout$Shared$auto(
						a('HOLD'))
					]))
			]),
		A2(
			$author$project$Layout$Shared$withScreen,
			$author$project$Layout$Shared$tall(
				$author$project$Layout$Page$EnvPage(e)),
			A2(
				$author$project$Layout$Shared$withHeader,
				_List_fromArray(
					[
						a('TYPE')
					]),
				A2(
					$author$project$Layout$Shared$module_,
					9,
					'ENVELOPE ' + $elm$core$String$fromInt(
						$author$project$Addr$envNumber(e))))));
};
var $author$project$Addr$Env1 = 0;
var $author$project$Addr$Env2 = 1;
var $author$project$Addr$Env3 = 2;
var $author$project$Addr$envs = _List_fromArray(
	[0, 1, 2]);
var $author$project$Addr$Filter = {$: 1};
var $author$project$Layout$Shared$addGroups = F2(
	function (gs, _v0) {
		var m = _v0;
		return _Utils_update(
			m,
			{
				aM: _Utils_ap(m.aM, gs)
			});
	});
var $author$project$Ui$Chip$Filter = 6;
var $author$project$Layout$Shared$NextSlice = {$: 2};
var $author$project$Layout$Shared$AsMenu = 5;
var $author$project$Layout$Shared$menu = function (a) {
	return {cQ: a, ar: 5};
};
var $author$project$Layout$Shared$withExtras = F2(
	function (xs, _v0) {
		var m = _v0;
		return _Utils_update(
			m,
			{by: xs});
	});
var $author$project$Layout$Shared$filterMod = function () {
	var a = $author$project$Addr$named($author$project$Addr$Filter);
	return A2(
		$author$project$Layout$Shared$withExtras,
		_List_fromArray(
			[$author$project$Layout$Shared$NextSlice]),
		A2(
			$author$project$Layout$Shared$withGroups,
			_List_fromArray(
				[
					A2(
					$author$project$Layout$Shared$group,
					'',
					_List_fromArray(
						[
							$author$project$Layout$Shared$fader(
							a('FB')),
							$author$project$Layout$Shared$fader(
							a('LEVEL'))
						])),
					A2(
					$author$project$Layout$Shared$group,
					'JACKS',
					_List_fromArray(
						[
							$author$project$Layout$Shared$menu(
							a('FM3IN')),
							$author$project$Layout$Shared$menu(
							a('QMIN'))
						]))
				]),
			A2($author$project$Layout$Shared$module_, 6, 'FILTER MOD')));
}();
var $author$project$Layout$Drum$filterMod = A2(
	$author$project$Layout$Shared$addGroups,
	_List_fromArray(
		[
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$fader(
					A2($author$project$Addr$named, $author$project$Addr$Filter, 'STAB'))
				]))
		]),
	$author$project$Layout$Shared$filterMod);
var $author$project$Addr$LfoBlock = function (a) {
	return {$: 5, a: a};
};
var $author$project$Layout$Page$LfoPage = function (a) {
	return {$: 7, a: a};
};
var $author$project$Ui$Chip$Lfos = 10;
var $author$project$Layout$Shared$AsHero = 2;
var $author$project$Layout$Shared$hero = function (a) {
	return {cQ: a, ar: 2};
};
var $author$project$Ui$Screen$Strip = 0;
var $author$project$Layout$Shared$strip = function (page) {
	return {
		aG: A2($author$project$Layout$Shared$Band, 0, $elm$core$Maybe$Nothing),
		bz: $elm$core$Maybe$Nothing,
		bM: $author$project$Layout$Page$Drawn(page),
		bc: _List_Nil
	};
};
var $author$project$Layout$Shared$lfo = function (l) {
	var a = $author$project$Addr$named(
		$author$project$Addr$LfoBlock(l));
	return A2(
		$author$project$Layout$Shared$withGroups,
		_List_fromArray(
			[
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$hero(
						a('RATE')),
						$author$project$Layout$Shared$hero(
						a('RISE')),
						$author$project$Layout$Shared$auto(
						a('SHAPE'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$fader(
						a('DEPTH')),
						$author$project$Layout$Shared$auto(
						a('SYNC')),
						$author$project$Layout$Shared$knob(
						a('PHASE')),
						$author$project$Layout$Shared$knob(
						a('FALL')),
						$author$project$Layout$Shared$knob(
						a('SHAPE_B')),
						$author$project$Layout$Shared$auto(
						a('FORM'))
					]))
			]),
		A2(
			$author$project$Layout$Shared$withScreen,
			$author$project$Layout$Shared$strip(
				$author$project$Layout$Page$LfoPage(l)),
			A2(
				$author$project$Layout$Shared$withHeader,
				_List_fromArray(
					[
						a('TYPE')
					]),
				A2(
					$author$project$Layout$Shared$module_,
					10,
					'LFO ' + $elm$core$String$fromInt(
						$author$project$Addr$lfoNumber(l))))));
};
var $author$project$Addr$Lfo1 = 0;
var $author$project$Addr$Lfo2 = 1;
var $author$project$Addr$Lfo3 = 2;
var $author$project$Addr$lfos = _List_fromArray(
	[0, 1, 2]);
var $author$project$Ui$Chip$Mod = 11;
var $author$project$Layout$Shared$PartMatrix = {$: 3};
var $author$project$Layout$Shared$Whole = 1;
var $author$project$Layout$Shared$whole = function (_v0) {
	var m = _v0;
	return _Utils_update(
		m,
		{dC: 1});
};
var $author$project$Layout$Shared$withNote = F2(
	function (n, _v0) {
		var m = _v0;
		return _Utils_update(
			m,
			{$7: n});
	});
var $author$project$Layout$Shared$mod = A2(
	$author$project$Layout$Shared$withExtras,
	_List_fromArray(
		[$author$project$Layout$Shared$PartMatrix]),
	$author$project$Layout$Shared$whole(
		A2(
			$author$project$Layout$Shared$withNote,
			'PATCH BAY',
			A2($author$project$Layout$Shared$module_, 11, 'MOD'))));
var $author$project$Addr$Out = {$: 3};
var $author$project$Ui$Chip$Out = 13;
var $author$project$Layout$Page$Snd = {$: 5};
var $author$project$Layout$Drum$out = function () {
	var a = $author$project$Addr$named($author$project$Addr$Out);
	return A2(
		$author$project$Layout$Shared$withGroups,
		_List_fromArray(
			[
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$fader(
						a('SEND1')),
						$author$project$Layout$Shared$fader(
						a('SEND2')),
						$author$project$Layout$Shared$fader(
						a('SEND3'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$fader(
						a('WIDTH'))
					]))
			]),
		A2(
			$author$project$Layout$Shared$withScreen,
			$author$project$Layout$Shared$strip($author$project$Layout$Page$Snd),
			A2(
				$author$project$Layout$Shared$withNote,
				'SENDS · WIDTH · WHOLE KIT',
				A2($author$project$Layout$Shared$module_, 13, 'OUT'))));
}();
var $author$project$Addr$Kit = {$: 11};
var $author$project$Ui$Chip$Kit = 12;
var $author$project$Layout$Page$PadKit = 0;
var $author$project$Addr$Voice = {$: 0};
var $author$project$Layout$Drum$pads = function (_v0) {
	var first = _v0.a;
	var rest = _v0.b;
	var row = function (p) {
		var a = $author$project$Addr$named(
			A2($author$project$Addr$Pad, p, $author$project$Addr$Voice));
		return A2(
			$author$project$Layout$Shared$group,
			'PAD ' + $author$project$Ui$Pad$label(p),
			_List_fromArray(
				[
					$author$project$Layout$Shared$knob(
					a('LEVEL')),
					$author$project$Layout$Shared$knob(
					a('PAN')),
					$author$project$Layout$Shared$menu(
					a('CHOKE')),
					$author$project$Layout$Shared$auto(
					a('RETRIG'))
				]));
	};
	var last = A3($elm$core$List$foldl, $elm$core$Basics$always, first, rest);
	return A2(
		$author$project$Layout$Shared$withGroups,
		_Utils_ap(
			(!first) ? _List_fromArray(
				[
					A2(
					$author$project$Layout$Shared$group,
					'',
					_List_fromArray(
						[
							$author$project$Layout$Shared$menu(
							A2($author$project$Addr$named, $author$project$Addr$Kit, 'TONAL')),
							$author$project$Layout$Shared$knob(
							A2($author$project$Addr$named, $author$project$Addr$Kit, 'VARIETY'))
						]))
				]) : _List_Nil,
			A2(
				$elm$core$List$map,
				row,
				A2($elm$core$List$cons, first, rest))),
		A2(
			$author$project$Layout$Shared$withScreen,
			$author$project$Layout$Shared$strip(
				A2($author$project$Layout$Page$PadDrawn, first, 0)),
			A2(
				$author$project$Layout$Shared$module_,
				12,
				'PADS ' + ($elm$core$String$fromInt(
					$author$project$Ui$Pad$number(first)) + ('–' + $elm$core$String$fromInt(
					$author$project$Ui$Pad$number(last)))))));
};
var $author$project$Ui$Chip$Fx = 7;
var $author$project$Addr$VoiceFx = {$: 2};
var $author$project$Layout$Shared$voiceFx = function (page) {
	var a = $author$project$Addr$named($author$project$Addr$VoiceFx);
	return A2(
		$author$project$Layout$Shared$withGroups,
		_List_fromArray(
			[
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$auto(
						a('PLACE'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$hero(
						a('P1')),
						$author$project$Layout$Shared$knob(
						a('P2'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$fader(
						a('P3')),
						$author$project$Layout$Shared$fader(
						a('MIX'))
					]))
			]),
		A2(
			$author$project$Layout$Shared$withScreen,
			$author$project$Layout$Shared$strip(page),
			A2(
				$author$project$Layout$Shared$withHeader,
				_List_fromArray(
					[
						a('TYPE')
					]),
				A2($author$project$Layout$Shared$module_, 7, 'VOICE FX'))));
};
var $author$project$Layout$Drum$wholeKit = $author$project$Layout$Shared$withNote('WHOLE KIT');
var $author$project$Layout$Drum$kit = _Utils_ap(
	_List_fromArray(
		[
			$author$project$Layout$Drum$pads(
			_Utils_Tuple2(
				0,
				_List_fromArray(
					[1, 2, 3, 4, 5]))),
			$author$project$Layout$Drum$pads(
			_Utils_Tuple2(
				6,
				_List_fromArray(
					[7, 8, 9, 10, 11]))),
			$author$project$Layout$Drum$wholeKit(
			$author$project$Layout$Shared$voiceFx(
				A2($author$project$Layout$Page$PadDrawn, 0, 4))),
			$author$project$Layout$Drum$out,
			$author$project$Layout$Drum$wholeKit($author$project$Layout$Drum$filterMod)
		]),
	_Utils_ap(
		A2(
			$elm$core$List$map,
			A2($elm$core$Basics$composeR, $author$project$Layout$Shared$envelope, $author$project$Layout$Drum$wholeKit),
			$author$project$Addr$envs),
		_Utils_ap(
			A2(
				$elm$core$List$map,
				A2($elm$core$Basics$composeR, $author$project$Layout$Shared$lfo, $author$project$Layout$Drum$wholeKit),
				$author$project$Addr$lfos),
			_List_fromArray(
				[$author$project$Layout$Shared$mod]))));
var $author$project$Addr$Amp = {$: 1};
var $author$project$Ui$Screen$CellA = 0;
var $author$project$Ui$Screen$CellB = 1;
var $author$project$Ui$Chip$Pad = 14;
var $author$project$Layout$Page$PadAmp = 2;
var $author$project$Addr$PadFilter = {$: 4};
var $author$project$Layout$Page$PadFlt = 1;
var $author$project$Layout$Page$PadMch = 0;
var $author$project$Layout$Page$PadPenv = 3;
var $author$project$Layout$Page$PadPlfo = 1;
var $author$project$Layout$Shared$PadRoutes = function (a) {
	return {$: 4, a: a};
};
var $author$project$Layout$Page$PadScoped = F2(
	function (a, b) {
		return {$: 9, a: a, b: b};
	});
var $author$project$Addr$PitchEnv = {$: 2};
var $author$project$Addr$PitchLfo = {$: 3};
var $author$project$Layout$Page$Scoped = function (a) {
	return {$: 1, a: a};
};
var $author$project$Layout$Shared$filterCore = F2(
	function (block, page) {
		var a = $author$project$Addr$named(block);
		return A2(
			$author$project$Layout$Shared$withGroups,
			_List_fromArray(
				[
					A2(
					$author$project$Layout$Shared$group,
					'',
					_List_fromArray(
						[
							$author$project$Layout$Shared$hero(
							a('CUTOFF')),
							$author$project$Layout$Shared$knob(
							a('RESO'))
						])),
					A2(
					$author$project$Layout$Shared$group,
					'',
					_List_fromArray(
						[
							$author$project$Layout$Shared$auto(
							a('MODE')),
							$author$project$Layout$Shared$auto(
							a('VOICE')),
							$author$project$Layout$Shared$knob(
							a('MORPH'))
						]))
				]),
			A2(
				$author$project$Layout$Shared$withScreen,
				$author$project$Layout$Shared$tall(page),
				A2(
					$author$project$Layout$Shared$withHeader,
					_List_fromArray(
						[
							a('KIND')
						]),
					A2($author$project$Layout$Shared$module_, 6, 'FILTER'))));
	});
var $author$project$Layout$Shared$GaugeOf = function (a) {
	return {$: 1, a: a};
};
var $author$project$Layout$Shared$gauge = F2(
	function (page, f) {
		return {
			aG: $author$project$Layout$Shared$GaugeOf(f),
			bz: $elm$core$Maybe$Nothing,
			bM: page,
			bc: _List_Nil
		};
	});
var $author$project$Layout$Shared$AsHeroFader = 4;
var $author$project$Layout$Shared$heroFader = function (a) {
	return {cQ: a, ar: 4};
};
var $author$project$Layout$Shared$withChip = F2(
	function (c, _v0) {
		var m = _v0;
		return _Utils_update(
			m,
			{cV: c});
	});
var $author$project$Layout$Drum$pad = function (p) {
	var _this = A2(
		$elm$core$Basics$composeR,
		$author$project$Layout$Shared$withNote(
			'PAD ' + $author$project$Ui$Pad$label(p)),
		$author$project$Layout$Shared$withChip(14));
	var on = $author$project$Layout$Page$PadDrawn(p);
	var a = function (block) {
		return $author$project$Addr$named(
			A2($author$project$Addr$Pad, p, block));
	};
	return _Utils_ap(
		A2(
			$elm$core$List$map,
			_this,
			_List_fromArray(
				[
					A2(
					$author$project$Layout$Shared$withGroups,
					_List_fromArray(
						[
							A2(
							$author$project$Layout$Shared$group,
							'',
							_List_fromArray(
								[
									$author$project$Layout$Shared$heroFader(
									A2(a, $author$project$Addr$Voice, 'LEVEL')),
									$author$project$Layout$Shared$knob(
									A2(a, $author$project$Addr$Voice, 'PAN'))
								])),
							A2(
							$author$project$Layout$Shared$group,
							'KEYS',
							_List_fromArray(
								[
									$author$project$Layout$Shared$auto(
									A2(a, $author$project$Addr$Voice, 'CHOKE')),
									$author$project$Layout$Shared$auto(
									A2(a, $author$project$Addr$Voice, 'RETRIG')),
									$author$project$Layout$Shared$knob(
									A2(a, $author$project$Addr$Voice, 'VARIETY'))
								]))
						]),
					A2(
						$author$project$Layout$Shared$withScreen,
						$author$project$Layout$Shared$strip(
							on(0)),
						A2($author$project$Layout$Shared$module_, 14, 'PAD'))),
					A2(
					$author$project$Layout$Shared$withGroups,
					_List_fromArray(
						[
							A2(
							$author$project$Layout$Shared$group,
							'A–F',
							_List_fromArray(
								[
									$author$project$Layout$Shared$hero(
									A2(a, $author$project$Addr$Voice, 'KNOB_A')),
									$author$project$Layout$Shared$knob(
									A2(a, $author$project$Addr$Voice, 'KNOB_B')),
									$author$project$Layout$Shared$knob(
									A2(a, $author$project$Addr$Voice, 'KNOB_C')),
									$author$project$Layout$Shared$knob(
									A2(a, $author$project$Addr$Voice, 'KNOB_D')),
									$author$project$Layout$Shared$knob(
									A2(a, $author$project$Addr$Voice, 'KNOB_E')),
									$author$project$Layout$Shared$knob(
									A2(a, $author$project$Addr$Voice, 'KNOB_F'))
								])),
							A2(
							$author$project$Layout$Shared$group,
							'MORE',
							_List_fromArray(
								[
									$author$project$Layout$Shared$knob(
									A2(a, $author$project$Addr$Voice, 'KNOB_G')),
									$author$project$Layout$Shared$knob(
									A2(a, $author$project$Addr$Voice, 'KNOB_H'))
								]))
						]),
					A2(
						$author$project$Layout$Shared$withScreen,
						A2(
							$author$project$Layout$Shared$gauge,
							$author$project$Layout$Page$Scoped(
								A2($author$project$Layout$Page$PadScoped, p, 0)),
							0),
						A2(
							$author$project$Layout$Shared$withHeader,
							_List_fromArray(
								[
									A2(a, $author$project$Addr$Voice, 'MACHINE')
								]),
							A2($author$project$Layout$Shared$module_, 14, 'MACHINE')))),
					A2(
					$author$project$Layout$Shared$filterCore,
					A2($author$project$Addr$Pad, p, $author$project$Addr$PadFilter),
					on(1)),
					A2(
					$author$project$Layout$Shared$withGroups,
					_List_fromArray(
						[
							A2(
							$author$project$Layout$Shared$group,
							'',
							_List_fromArray(
								[
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$Amp, 'ATTACK')),
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$Amp, 'HOLD')),
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$Amp, 'DECAY'))
								])),
							A2(
							$author$project$Layout$Shared$group,
							'',
							_List_fromArray(
								[
									$author$project$Layout$Shared$auto(
									A2(a, $author$project$Addr$Amp, 'SPEED')),
									$author$project$Layout$Shared$auto(
									A2(a, $author$project$Addr$Amp, 'MODE')),
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$Amp, 'VEL'))
								])),
							A2(
							$author$project$Layout$Shared$group,
							'GATE',
							_List_fromArray(
								[
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$Amp, 'LPG')),
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$Amp, 'GATE_DECAY')),
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$Amp, 'STRIKE'))
								]))
						]),
					A2(
						$author$project$Layout$Shared$withScreen,
						$author$project$Layout$Shared$tall(
							on(2)),
						A2($author$project$Layout$Shared$module_, 14, 'AMP'))),
					A2(
					$author$project$Layout$Shared$withGroups,
					_List_fromArray(
						[
							A2(
							$author$project$Layout$Shared$group,
							'',
							_List_fromArray(
								[
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$PitchEnv, 'ATTACK')),
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$PitchEnv, 'HOLD')),
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$PitchEnv, 'DECAY'))
								])),
							A2(
							$author$project$Layout$Shared$group,
							'',
							_List_fromArray(
								[
									$author$project$Layout$Shared$auto(
									A2(a, $author$project$Addr$PitchEnv, 'SPEED'))
								]))
						]),
					A2(
						$author$project$Layout$Shared$withScreen,
						$author$project$Layout$Shared$tall(
							on(3)),
						A2($author$project$Layout$Shared$module_, 14, 'PITCH ENV'))),
					A2(
					$author$project$Layout$Shared$withGroups,
					_List_fromArray(
						[
							A2(
							$author$project$Layout$Shared$group,
							'',
							_List_fromArray(
								[
									$author$project$Layout$Shared$hero(
									A2(a, $author$project$Addr$PitchLfo, 'SPEED')),
									$author$project$Layout$Shared$auto(
									A2(a, $author$project$Addr$PitchLfo, 'WAVE'))
								])),
							A2(
							$author$project$Layout$Shared$group,
							'',
							_List_fromArray(
								[
									$author$project$Layout$Shared$fader(
									A2(a, $author$project$Addr$PitchLfo, 'DEPTH')),
									$author$project$Layout$Shared$knob(
									A2(a, $author$project$Addr$PitchLfo, 'PHASE')),
									$author$project$Layout$Shared$auto(
									A2(a, $author$project$Addr$PitchLfo, 'MODE'))
								]))
						]),
					A2(
						$author$project$Layout$Shared$withScreen,
						A2(
							$author$project$Layout$Shared$gauge,
							$author$project$Layout$Page$Scoped(
								A2($author$project$Layout$Page$PadScoped, p, 1)),
							1),
						A2($author$project$Layout$Shared$module_, 14, 'PITCH LFO'))),
					A2(
					$author$project$Layout$Shared$withExtras,
					_List_fromArray(
						[
							$author$project$Layout$Shared$PadRoutes(p)
						]),
					A2($author$project$Layout$Shared$module_, 14, 'ROUTE 1–4'))
				])),
		_List_fromArray(
			[$author$project$Layout$Shared$mod]));
};
var $author$project$Layout$Drum$every = _Utils_ap(
	$author$project$Layout$Drum$kit,
	A2($elm$core$List$concatMap, $author$project$Layout$Drum$pad, $author$project$Ui$Pad$all));
var $author$project$Layout$Page$Fx = {$: 4};
var $author$project$Layout$Page$Alg = {$: 0};
var $author$project$Addr$Algo = {$: 6};
var $author$project$Ui$Screen$AlgoChart = {$: 0};
var $author$project$Ui$Chip$Algorithm = 0;
var $author$project$Ui$Screen$CellC = 2;
var $author$project$Layout$Algo$chartFocus = 2;
var $author$project$Layout$Shared$withFallback = F2(
	function (g, _v0) {
		var s = _v0;
		return _Utils_update(
			s,
			{
				bz: $elm$core$Maybe$Just(g)
			});
	});
var $author$project$Layout$Shared$withFocus = F2(
	function (f, _v0) {
		var s = _v0;
		var _v1 = s.aG;
		if (!_v1.$) {
			var shape = _v1.a;
			return _Utils_update(
				s,
				{
					aG: A2(
						$author$project$Layout$Shared$Band,
						shape,
						$elm$core$Maybe$Just(f))
				});
		} else {
			return _Utils_update(
				s,
				{
					aG: $author$project$Layout$Shared$GaugeOf(f)
				});
		}
	});
var $author$project$Layout$Algo$algorithm = function () {
	var a = $author$project$Addr$named($author$project$Addr$Algo);
	return A2(
		$author$project$Layout$Shared$withGroups,
		_List_fromArray(
			[
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$menu(
						a('ALG_A')),
						$author$project$Layout$Shared$menu(
						a('ALG_B'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$hero(
						a('MORPH')),
						$author$project$Layout$Shared$knob(
						a('TRNSP')),
						$author$project$Layout$Shared$knob(
						a('VOWEL'))
					]))
			]),
		A2(
			$author$project$Layout$Shared$withScreen,
			A2(
				$author$project$Layout$Shared$withFocus,
				$author$project$Layout$Algo$chartFocus,
				A2(
					$author$project$Layout$Shared$withFallback,
					$author$project$Ui$Screen$AlgoChart,
					$author$project$Layout$Shared$strip($author$project$Layout$Page$Alg))),
			A2($author$project$Layout$Shared$module_, 0, 'ALGORITHM')));
}();
var $author$project$Ui$Chip$Amp = 8;
var $author$project$Layout$Shared$ampOut = function () {
	var a = $author$project$Addr$named($author$project$Addr$Out);
	return A2(
		$author$project$Layout$Shared$withGroups,
		_List_fromArray(
			[
				A2(
				$author$project$Layout$Shared$group,
				'GATE',
				_List_fromArray(
					[
						$author$project$Layout$Shared$heroFader(
						a('LPG')),
						$author$project$Layout$Shared$fader(
						a('DECAY')),
						$author$project$Layout$Shared$fader(
						a('STRIKE')),
						$author$project$Layout$Shared$fader(
						a('VEL')),
						$author$project$Layout$Shared$fader(
						a('VCA'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'STEREO',
				_List_fromArray(
					[
						$author$project$Layout$Shared$knob(
						a('PAN')),
						$author$project$Layout$Shared$fader(
						a('WIDTH'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'OUT',
				_List_fromArray(
					[
						$author$project$Layout$Shared$heroFader(
						a('LEVEL')),
						$author$project$Layout$Shared$fader(
						a('SEND1')),
						$author$project$Layout$Shared$fader(
						a('SEND2')),
						$author$project$Layout$Shared$fader(
						a('SEND3'))
					]))
			]),
		A2(
			$author$project$Layout$Shared$withScreen,
			$author$project$Layout$Shared$strip($author$project$Layout$Page$Snd),
			A2(
				$author$project$Layout$Shared$withNote,
				'LOW-PASS GATE · STEREO · SENDS',
				A2($author$project$Layout$Shared$module_, 8, 'AMP · OUT'))));
}();
var $author$project$Layout$Page$Flt = {$: 3};
var $author$project$Layout$Shared$filter = A2(
	$author$project$Layout$Shared$addGroups,
	_List_fromArray(
		[
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$fader(
					A2($author$project$Addr$named, $author$project$Addr$Filter, 'STAB'))
				]))
		]),
	A2($author$project$Layout$Shared$filterCore, $author$project$Addr$Filter, $author$project$Layout$Page$Flt));
var $author$project$Addr$Op = function (a) {
	return {$: 7, a: a};
};
var $author$project$Layout$Page$OpPage = function (a) {
	return {$: 2, a: a};
};
var $author$project$Ui$Screen$OpWave = {$: 1};
var $author$project$Ui$Chip$Operators = 2;
var $author$project$Addr$operatorNumber = function (o) {
	switch (o) {
		case 0:
			return 1;
		case 1:
			return 2;
		case 2:
			return 3;
		case 3:
			return 4;
		case 4:
			return 5;
		default:
			return 6;
	}
};
var $author$project$Layout$Algo$operator = function (o) {
	var a = $author$project$Addr$named(
		$author$project$Addr$Op(o));
	return A2(
		$author$project$Layout$Shared$withGroups,
		_List_fromArray(
			[
				A2(
				$author$project$Layout$Shared$group,
				'PITCH',
				_List_fromArray(
					[
						$author$project$Layout$Shared$hero(
						a('CRSE')),
						$author$project$Layout$Shared$knob(
						a('FINE')),
						$author$project$Layout$Shared$knob(
						a('DETUN')),
						$author$project$Layout$Shared$fader(
						a('FDBK'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'OUTPUT',
				_List_fromArray(
					[
						$author$project$Layout$Shared$heroFader(
						a('LEVEL')),
						$author$project$Layout$Shared$fader(
						a('VEL'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'ENVELOPE',
				_List_fromArray(
					[
						$author$project$Layout$Shared$fader(
						a('AR')),
						$author$project$Layout$Shared$fader(
						a('D1R')),
						$author$project$Layout$Shared$fader(
						a('D1L')),
						$author$project$Layout$Shared$fader(
						a('D2R')),
						$author$project$Layout$Shared$fader(
						a('RR')),
						$author$project$Layout$Shared$fader(
						a('RS'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'BAND',
				_List_fromArray(
					[
						$author$project$Layout$Shared$hero(
						a('FRMT')),
						$author$project$Layout$Shared$knob(
						a('BW')),
						$author$project$Layout$Shared$fader(
						a('SKIRT')),
						$author$project$Layout$Shared$fader(
						a('KEY')),
						$author$project$Layout$Shared$fader(
						a('RES')),
						$author$project$Layout$Shared$auto(
						a('VSLOT'))
					]))
			]),
		A2(
			$author$project$Layout$Shared$withScreen,
			A2(
				$author$project$Layout$Shared$withFallback,
				$author$project$Ui$Screen$OpWave,
				$author$project$Layout$Shared$strip(
					$author$project$Layout$Page$OpPage(o))),
			A2(
				$author$project$Layout$Shared$withHeader,
				_List_fromArray(
					[
						a('WAVE')
					]),
				A2(
					$author$project$Layout$Shared$module_,
					2,
					'OP ' + $elm$core$String$fromInt(
						$author$project$Addr$operatorNumber(o))))));
};
var $author$project$Addr$OpA = 0;
var $author$project$Addr$OpB = 1;
var $author$project$Addr$OpC = 2;
var $author$project$Addr$OpD = 3;
var $author$project$Addr$OpE = 4;
var $author$project$Addr$OpF = 5;
var $author$project$Addr$operators = _List_fromArray(
	[0, 1, 2, 3, 4, 5]);
var $author$project$Layout$Page$Pit = {$: 1};
var $author$project$Addr$Pitch = {$: 0};
var $author$project$Ui$Chip$Pitch = 1;
var $author$project$Layout$Shared$pitchWith = function (sc) {
	var a = $author$project$Addr$named($author$project$Addr$Pitch);
	return A2(
		$author$project$Layout$Shared$withGroups,
		_List_fromArray(
			[
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$hero(
						a('PITCH')),
						$author$project$Layout$Shared$knob(
						a('FINE'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$fader(
						a('GLIDE_TIME'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$auto(
						a('STEAL')),
						$author$project$Layout$Shared$auto(
						a('SNAP'))
					]))
			]),
		A2(
			$author$project$Layout$Shared$withScreen,
			sc,
			A2($author$project$Layout$Shared$module_, 1, 'PITCH')));
};
var $author$project$Layout$Shared$pitch = $author$project$Layout$Shared$pitchWith(
	$author$project$Layout$Shared$strip($author$project$Layout$Page$Pit));
var $author$project$Layout$Algo$modules = _Utils_ap(
	_List_fromArray(
		[$author$project$Layout$Algo$algorithm, $author$project$Layout$Shared$pitch]),
	_Utils_ap(
		A2($elm$core$List$map, $author$project$Layout$Algo$operator, $author$project$Addr$operators),
		_Utils_ap(
			_List_fromArray(
				[
					$author$project$Layout$Shared$filter,
					$author$project$Layout$Shared$filterMod,
					$author$project$Layout$Shared$voiceFx($author$project$Layout$Page$Fx),
					$author$project$Layout$Shared$ampOut
				]),
			_Utils_ap(
				A2($elm$core$List$map, $author$project$Layout$Shared$envelope, $author$project$Addr$envs),
				_Utils_ap(
					A2($elm$core$List$map, $author$project$Layout$Shared$lfo, $author$project$Addr$lfos),
					_List_fromArray(
						[$author$project$Layout$Shared$mod]))))));
var $author$project$Layout$Page$Exc = {$: 3};
var $author$project$Ui$Chip$Resonator = 4;
var $author$project$Addr$Modal = {$: 9};
var $author$project$Layout$Modal$a = $author$project$Addr$named($author$project$Addr$Modal);
var $author$project$Layout$Modal$exciter = A2(
	$author$project$Layout$Shared$withGroups,
	_List_fromArray(
		[
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$hero(
					$author$project$Layout$Modal$a('EXCITE')),
					$author$project$Layout$Shared$hero(
					$author$project$Layout$Modal$a('FORCE')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Modal$a('COLOR')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Modal$a('BURST')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Modal$a('SPEED'))
				]))
		]),
	A2(
		$author$project$Layout$Shared$withScreen,
		A2(
			$author$project$Layout$Shared$gauge,
			$author$project$Layout$Page$Scoped($author$project$Layout$Page$Exc),
			0),
		A2($author$project$Layout$Shared$module_, 4, 'EXCITER')));
var $author$project$Layout$Page$Mdl2 = {$: 4};
var $author$project$Layout$Modal$modal2 = A2(
	$author$project$Layout$Shared$withGroups,
	_List_fromArray(
		[
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$auto(
					$author$project$Layout$Modal$a('MODES'))
				])),
			A2(
			$author$project$Layout$Shared$group,
			'BODY',
			_List_fromArray(
				[
					$author$project$Layout$Shared$knob(
					$author$project$Layout$Modal$a('COUPLE')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Modal$a('HALO')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Modal$a('BODY'))
				])),
			A2(
			$author$project$Layout$Shared$group,
			'ENSEMBLE',
			_List_fromArray(
				[
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Modal$a('E.DPT')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Modal$a('E.RAT')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Modal$a('E.MIX'))
				]))
		]),
	A2(
		$author$project$Layout$Shared$withScreen,
		A2(
			$author$project$Layout$Shared$gauge,
			$author$project$Layout$Page$Scoped($author$project$Layout$Page$Mdl2),
			0),
		A2($author$project$Layout$Shared$module_, 4, 'MODAL-2')));
var $author$project$Layout$Page$Res = {$: 2};
var $author$project$Layout$Modal$resonator = A2(
	$author$project$Layout$Shared$withGroups,
	_List_fromArray(
		[
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$hero(
					$author$project$Layout$Modal$a('BRIGHT')),
					$author$project$Layout$Shared$knob(
					$author$project$Layout$Modal$a('STRUCTURE'))
				])),
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Modal$a('DAMP')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Modal$a('POS'))
				]))
		]),
	A2(
		$author$project$Layout$Shared$withScreen,
		A2(
			$author$project$Layout$Shared$gauge,
			$author$project$Layout$Page$Scoped($author$project$Layout$Page$Res),
			2),
		A2(
			$author$project$Layout$Shared$withHeader,
			_List_fromArray(
				[
					$author$project$Layout$Modal$a('MODE')
				]),
			A2($author$project$Layout$Shared$module_, 4, 'RESONATOR'))));
var $author$project$Layout$Modal$modules = _Utils_ap(
	_List_fromArray(
		[
			$author$project$Layout$Modal$resonator,
			$author$project$Layout$Modal$exciter,
			$author$project$Layout$Modal$modal2,
			$author$project$Layout$Shared$pitch,
			$author$project$Layout$Shared$filter,
			$author$project$Layout$Shared$filterMod,
			$author$project$Layout$Shared$voiceFx($author$project$Layout$Page$Fx),
			$author$project$Layout$Shared$ampOut
		]),
	_Utils_ap(
		A2($elm$core$List$map, $author$project$Layout$Shared$envelope, $author$project$Addr$envs),
		_Utils_ap(
			A2($elm$core$List$map, $author$project$Layout$Shared$lfo, $author$project$Addr$lfos),
			_List_fromArray(
				[$author$project$Layout$Shared$mod]))));
var $author$project$Layout$Page$TapePit = {$: 8};
var $author$project$Layout$Page$Deck = {$: 6};
var $author$project$Ui$Chip$Tape = 5;
var $author$project$Addr$Tape = {$: 10};
var $author$project$Layout$Tape$a = $author$project$Addr$named($author$project$Addr$Tape);
var $author$project$Layout$Tape$deck = A2(
	$author$project$Layout$Shared$withGroups,
	_List_fromArray(
		[
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$hero(
					$author$project$Layout$Tape$a('POSITION'))
				])),
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$knob(
					$author$project$Layout$Tape$a('MOTION')),
					$author$project$Layout$Shared$auto(
					$author$project$Layout$Tape$a('TYPE'))
				])),
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Tape$a('SIZE')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Tape$a('DRAG')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Tape$a('STRETCH_LENGTH')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Tape$a('XFADE')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Tape$a('DRIFT')),
					$author$project$Layout$Shared$auto(
					$author$project$Layout$Tape$a('MODE'))
				]))
		]),
	A2(
		$author$project$Layout$Shared$withScreen,
		A2(
			$author$project$Layout$Shared$gauge,
			$author$project$Layout$Page$Scoped($author$project$Layout$Page$Deck),
			1),
		A2(
			$author$project$Layout$Shared$withHeader,
			_List_fromArray(
				[
					$author$project$Layout$Tape$a('MODEL')
				]),
			A2($author$project$Layout$Shared$module_, 5, 'DECK'))));
var $author$project$Layout$Page$Mch = {$: 7};
var $author$project$Layout$Tape$machine = A2(
	$author$project$Layout$Shared$withGroups,
	_List_fromArray(
		[
			A2(
			$author$project$Layout$Shared$group,
			'TAPE',
			_List_fromArray(
				[
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Tape$a('TAPE')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Tape$a('AGE')),
					$author$project$Layout$Shared$auto(
					$author$project$Layout$Tape$a('WOW'))
				])),
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$auto(
					$author$project$Layout$Tape$a('TRON')),
					$author$project$Layout$Shared$auto(
					$author$project$Layout$Tape$a('RETRIG')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Tape$a('GRAIN')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Tape$a('SPRAY')),
					$author$project$Layout$Shared$auto(
					$author$project$Layout$Tape$a('STRETCH_END')),
					$author$project$Layout$Shared$auto(
					$author$project$Layout$Tape$a('KEY'))
				]))
		]),
	A2(
		$author$project$Layout$Shared$withScreen,
		A2(
			$author$project$Layout$Shared$gauge,
			$author$project$Layout$Page$Scoped($author$project$Layout$Page$Mch),
			0),
		A2($author$project$Layout$Shared$module_, 5, 'MACHINE')));
var $author$project$Layout$Shared$Note = function (a) {
	return {$: 1, a: a};
};
var $author$project$Layout$Shared$SourceText = {$: 0};
var $author$project$Layout$Page$Src = {$: 5};
var $author$project$Layout$Tape$source = A2(
	$author$project$Layout$Shared$withExtras,
	_List_fromArray(
		[
			$author$project$Layout$Shared$SourceText,
			$author$project$Layout$Shared$Note('THE SAMPLE LIVES ON THE CARD: CHANGE IT ON THE UNIT, AND THE EDITOR SHOWS IT')
		]),
	A2(
		$author$project$Layout$Shared$withGroups,
		_List_fromArray(
			[
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$knob(
						$author$project$Layout$Tape$a('START')),
						$author$project$Layout$Shared$knob(
						$author$project$Layout$Tape$a('END'))
					]))
			]),
		A2(
			$author$project$Layout$Shared$withScreen,
			A2(
				$author$project$Layout$Shared$gauge,
				$author$project$Layout$Page$Scoped($author$project$Layout$Page$Src),
				1),
			A2(
				$author$project$Layout$Shared$withNote,
				'READ-ONLY',
				A2($author$project$Layout$Shared$module_, 5, 'SOURCE')))));
var $author$project$Layout$Tape$modules = _Utils_ap(
	_List_fromArray(
		[
			$author$project$Layout$Tape$source,
			$author$project$Layout$Tape$deck,
			$author$project$Layout$Tape$machine,
			$author$project$Layout$Shared$pitchWith(
			A2(
				$author$project$Layout$Shared$gauge,
				$author$project$Layout$Page$Scoped($author$project$Layout$Page$TapePit),
				0)),
			$author$project$Layout$Shared$filter,
			$author$project$Layout$Shared$filterMod,
			$author$project$Layout$Shared$voiceFx($author$project$Layout$Page$Fx),
			$author$project$Layout$Shared$ampOut
		]),
	_Utils_ap(
		A2($elm$core$List$map, $author$project$Layout$Shared$envelope, $author$project$Addr$envs),
		_Utils_ap(
			A2($elm$core$List$map, $author$project$Layout$Shared$lfo, $author$project$Addr$lfos),
			_List_fromArray(
				[$author$project$Layout$Shared$mod]))));
var $author$project$Addr$Osc1 = 0;
var $author$project$Addr$Osc2 = 1;
var $author$project$Layout$Page$Noise = {$: 1};
var $author$project$Ui$Chip$Oscillators = 3;
var $author$project$Addr$Va = {$: 8};
var $author$project$Layout$Va$va = $author$project$Addr$named($author$project$Addr$Va);
var $author$project$Layout$Va$mixer = A2(
	$author$project$Layout$Shared$withGroups,
	_List_fromArray(
		[
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Va$va('SUB'))
				])),
			A2(
			$author$project$Layout$Shared$group,
			'NOISE',
			_List_fromArray(
				[
					$author$project$Layout$Shared$auto(
					$author$project$Layout$Va$va('NOISEKIND')),
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Va$va('NOISE'))
				]))
		]),
	A2(
		$author$project$Layout$Shared$withScreen,
		A2(
			$author$project$Layout$Shared$gauge,
			$author$project$Layout$Page$Scoped($author$project$Layout$Page$Noise),
			1),
		A2($author$project$Layout$Shared$module_, 3, 'MIXER')));
var $author$project$Layout$Page$VaPage = {$: 0};
var $author$project$Addr$oscNumber = function (o) {
	if (!o) {
		return 1;
	} else {
		return 2;
	}
};
var $author$project$Addr$vaOsc = F2(
	function (o, _v0) {
		var f = _v0;
		return 'VA.' + (f + $elm$core$String$fromInt(
			$author$project$Addr$oscNumber(o)));
	});
var $author$project$Addr$vaNamed = F2(
	function (o, w) {
		return A2(
			$elm$core$Result$fromMaybe,
			'VA.' + (w + $elm$core$String$fromInt(
				$author$project$Addr$oscNumber(o))),
			A2(
				$elm$core$Maybe$map,
				$author$project$Addr$vaOsc(o),
				$author$project$Addr$field(w)));
	});
var $author$project$Layout$Shared$withReads = F2(
	function (rs, _v0) {
		var s = _v0;
		return _Utils_update(
			s,
			{bc: rs});
	});
var $author$project$Layout$Va$mode = A2(
	$author$project$Layout$Shared$withGroups,
	_List_fromArray(
		[
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$menu(
					$author$project$Layout$Va$va('MODE'))
				])),
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$hero(
					$author$project$Layout$Va$va('AMOUNT'))
				])),
			A2(
			$author$project$Layout$Shared$group,
			'',
			_List_fromArray(
				[
					$author$project$Layout$Shared$fader(
					$author$project$Layout$Va$va('STAB'))
				]))
		]),
	A2(
		$author$project$Layout$Shared$withScreen,
		A2(
			$author$project$Layout$Shared$withReads,
			_List_fromArray(
				[
					A2($author$project$Addr$vaNamed, 0, 'SHAPE'),
					A2($author$project$Addr$vaNamed, 1, 'SHAPE')
				]),
			A2(
				$author$project$Layout$Shared$gauge,
				$author$project$Layout$Page$Scoped($author$project$Layout$Page$VaPage),
				2)),
		A2($author$project$Layout$Shared$module_, 3, 'MODE')));
var $author$project$Ui$Screen$VaWave = {$: 6};
var $author$project$Layout$Va$waveCell = function (o) {
	if (!o) {
		return 0;
	} else {
		return 1;
	}
};
var $author$project$Layout$Va$osc = function (o) {
	var a = $author$project$Addr$vaNamed(o);
	return A2(
		$author$project$Layout$Shared$withGroups,
		_List_fromArray(
			[
				A2(
				$author$project$Layout$Shared$group,
				'',
				_List_fromArray(
					[
						$author$project$Layout$Shared$hero(
						a('WAVE')),
						$author$project$Layout$Shared$knob(
						a('SHAPE'))
					])),
				A2(
				$author$project$Layout$Shared$group,
				'PITCH',
				_List_fromArray(
					[
						$author$project$Layout$Shared$knob(
						a('CRSE')),
						$author$project$Layout$Shared$knob(
						a('FINE'))
					]))
			]),
		A2(
			$author$project$Layout$Shared$withScreen,
			A2(
				$author$project$Layout$Shared$withFallback,
				$author$project$Ui$Screen$VaWave,
				A2(
					$author$project$Layout$Shared$withReads,
					_List_fromArray(
						[
							a('SHAPE')
						]),
					A2(
						$author$project$Layout$Shared$gauge,
						$author$project$Layout$Page$Scoped($author$project$Layout$Page$VaPage),
						$author$project$Layout$Va$waveCell(o)))),
			A2(
				$author$project$Layout$Shared$module_,
				3,
				'OSC ' + $elm$core$String$fromInt(
					$author$project$Addr$oscNumber(o)))));
};
var $author$project$Layout$Va$modules = _Utils_ap(
	_List_fromArray(
		[
			$author$project$Layout$Va$osc(0),
			$author$project$Layout$Va$osc(1),
			$author$project$Layout$Va$mode,
			$author$project$Layout$Va$mixer,
			$author$project$Layout$Shared$filter,
			$author$project$Layout$Shared$filterMod,
			$author$project$Layout$Shared$voiceFx($author$project$Layout$Page$Fx),
			$author$project$Layout$Shared$ampOut
		]),
	_Utils_ap(
		A2($elm$core$List$map, $author$project$Layout$Shared$envelope, $author$project$Addr$envs),
		_Utils_ap(
			A2($elm$core$List$map, $author$project$Layout$Shared$lfo, $author$project$Addr$lfos),
			_List_fromArray(
				[$author$project$Layout$Shared$pitch, $author$project$Layout$Shared$mod]))));
var $author$project$View$EnginePage$layout = F2(
	function (e, tab) {
		var one = function (ms) {
			return {ci: ms, cE: ms};
		};
		switch (e) {
			case 0:
				return one($author$project$Layout$Algo$modules);
			case 2:
				return one($author$project$Layout$Va$modules);
			case 1:
				return one($author$project$Layout$Modal$modules);
			case 3:
				return one($author$project$Layout$Tape$modules);
			default:
				return {
					ci: $author$project$Layout$Drum$every,
					cE: function () {
						if (!tab.$) {
							return $author$project$Layout$Drum$kit;
						} else {
							var p = tab.a;
							return $author$project$Layout$Drum$pad(p);
						}
					}()
				};
		}
	});
var $author$project$Layout$Shared$chip = function (_v0) {
	var m = _v0;
	return m.cV;
};
var $author$project$Ui$Selector$Config = $elm$core$Basics$identity;
var $author$project$Ui$Selector$fromOptions = F2(
	function (a, opts) {
		return (($elm$core$List$length(opts) >= 4) && ($elm$core$List$length(opts) <= 8)) ? $elm$core$Maybe$Just(
			{cQ: a, ek: '', bJ: opts}) : $elm$core$Maybe$Nothing;
	});
var $author$project$Ui$Toggle$Config = $elm$core$Basics$identity;
var $author$project$Ui$Toggle$Three = F3(
	function (a, b, c) {
		return {$: 1, a: a, b: b, c: c};
	});
var $author$project$Ui$Toggle$three = F4(
	function (a, x, y, z) {
		return {
			cQ: a,
			ek: '',
			bQ: A3($author$project$Ui$Toggle$Three, x, y, z)
		};
	});
var $author$project$Ui$Toggle$Two = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Ui$Toggle$two = F3(
	function (a, x, y) {
		return {
			cQ: a,
			ek: '',
			bQ: A2($author$project$Ui$Toggle$Two, x, y)
		};
	});
var $author$project$Ui$Toggle$fromOptions = F2(
	function (a, opts) {
		if (!opts.b) {
			return $elm$core$Maybe$Nothing;
		} else {
			if (!opts.b.b) {
				return $elm$core$Maybe$Nothing;
			} else {
				if (!opts.b.b.b) {
					var x = opts.a;
					var _v1 = opts.b;
					var y = _v1.a;
					return $elm$core$Maybe$Just(
						A3($author$project$Ui$Toggle$two, a, x, y));
				} else {
					if (!opts.b.b.b.b) {
						var x = opts.a;
						var _v2 = opts.b;
						var y = _v2.a;
						var _v3 = _v2.b;
						var z = _v3.a;
						return $elm$core$Maybe$Just(
							A4($author$project$Ui$Toggle$three, a, x, y, z));
					} else {
						var _v4 = opts.b;
						var _v5 = _v4.b;
						var _v6 = _v5.b;
						return $elm$core$Maybe$Nothing;
					}
				}
			}
		}
	});
var $author$project$Ui$Selector$label = F2(
	function (l, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{ek: l});
	});
var $author$project$Ui$Toggle$label = F2(
	function (l, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{ek: l});
	});
var $author$project$View$EnginePage$MenuMsg = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Control$choice = function (_v0) {
	var c = _v0;
	return c.bu;
};
var $author$project$Ui$Control$choiceText = F2(
	function (opts, ch) {
		var _v0 = $author$project$Ui$Control$choice(ch);
		switch (_v0.$) {
			case 0:
				var i = _v0.a;
				return A2(
					$elm$core$Maybe$withDefault,
					'--',
					A2(
						$elm$core$Maybe$map,
						$elm$core$Tuple$second,
						$elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (_v1) {
									var k = _v1.a;
									return _Utils_eq(k, i);
								},
								opts))));
			case 1:
				return '??';
			default:
				return '--';
		}
	});
var $author$project$Ui$Control$chosenMark = function (_v0) {
	var c = _v0;
	return c.Q;
};
var $author$project$Ui$Control$Reading = $elm$core$Basics$identity;
var $author$project$Ui$Control$marked = F2(
	function (given, _v0) {
		var r = _v0;
		return _Utils_update(
			r,
			{Q: given});
	});
var $author$project$Ui$Control$Missing = {$: 1};
var $author$project$Ui$Control$missing = {K: $author$project$Ui$Control$Missing, Q: $author$project$Ui$Control$Clear};
var $author$project$Ui$Control$Known = function (a) {
	return {$: 0, a: a};
};
var $author$project$Ui$Control$reading = F2(
	function (n, t) {
		return {
			K: $author$project$Ui$Control$Known(
				{
					bI: A3($elm$core$Basics$clamp, 0, 1, n),
					aD: t
				}),
			Q: $author$project$Ui$Control$Clear
		};
	});
var $author$project$View$EnginePage$choiceReading = F2(
	function (m, p) {
		var ch = A2($author$project$View$EnginePage$chosen, m, p);
		var r = function () {
			var _v0 = $author$project$Ui$Control$current(ch);
			if (!_v0.$) {
				var i = _v0.a;
				return A2(
					$elm$core$Maybe$withDefault,
					$author$project$Ui$Control$missing,
					A2(
						$elm$core$Maybe$map,
						function (_v3) {
							var k = _v3.a;
							return A2(
								$author$project$Ui$Control$reading,
								k / A2(
									$elm$core$Basics$max,
									1,
									$elm$core$List$length(p.bJ) - 1),
								A2($author$project$Ui$Control$choiceText, p.bJ, ch));
						},
						$elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (_v2) {
									var o = _v2.b;
									return _Utils_eq(o, i);
								},
								A2(
									$elm$core$List$indexedMap,
									F2(
										function (k, _v1) {
											var o = _v1.a;
											return _Utils_Tuple2(k, o);
										}),
									p.bJ)))));
			} else {
				return $author$project$Ui$Control$missing;
			}
		}();
		return A2(
			$author$project$Ui$Control$marked,
			$author$project$Ui$Control$chosenMark(ch),
			r);
	});
var $author$project$Ui$Knob$Big = 1;
var $author$project$Ui$Knob$Config = $elm$core$Basics$identity;
var $author$project$Ui$Knob$hero = function (_v0) {
	var c = _v0;
	return _Utils_update(
		c,
		{dA: 1});
};
var $author$project$Ui$Knob$label = F2(
	function (l, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{ek: l});
	});
var $author$project$Ui$Knob$Regular = 0;
var $author$project$Ui$Tokens$Chars = $elm$core$Basics$identity;
var $author$project$Ui$Tokens$readoutChars = 8;
var $author$project$Ui$Knob$new = F2(
	function (a, p) {
		return {cQ: a, cg: $author$project$Ui$Tokens$readoutChars, ek: '', ds: p, dA: 0};
	});
var $author$project$Ui$Control$Bipolar = 1;
var $author$project$Ui$Control$Unipolar = 0;
var $author$project$Ui$Control$polarity = function (r) {
	return ((r.dj < 0) && (r.de > 0)) ? 1 : 0;
};
var $author$project$Ui$Control$Hero = 1;
var $author$project$Ui$Control$Knob = 0;
var $author$project$Ui$Control$cell = F3(
	function (attrs, label, body) {
		return A2(
			$elm$html$Html$div,
			A2(
				$elm$core$List$cons,
				$elm$html$Html$Attributes$class('c'),
				attrs),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('k'),
							$elm$html$Html$Attributes$title(label)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(label)
						])),
				body));
	});
var $author$project$Ui$Knob$diameter = function (s) {
	if (!s) {
		return 44;
	} else {
		return 66;
	}
};
var $author$project$Ui$Tokens$KnobBody = 3;
var $author$project$Ui$Tokens$KnobFace = 4;
var $elm$svg$Svg$trustedNode = _VirtualDom_nodeNS('http://www.w3.org/2000/svg');
var $elm$svg$Svg$circle = $elm$svg$Svg$trustedNode('circle');
var $elm$svg$Svg$Attributes$cx = _VirtualDom_attribute('cx');
var $elm$svg$Svg$Attributes$cy = _VirtualDom_attribute('cy');
var $author$project$Ui$Tokens$Acc = 1;
var $author$project$Ui$Tokens$KnobPointer = 5;
var $elm$core$Basics$cos = _Basics_cos;
var $elm$core$Basics$pi = _Basics_pi;
var $elm$core$Basics$degrees = function (angleInDegrees) {
	return (angleInDegrees * $elm$core$Basics$pi) / 180;
};
var $elm$core$Basics$sin = _Basics_sin;
var $author$project$Ui$Knob$arc = F2(
	function (t0, t1) {
		var point = function (t) {
			return _Utils_Tuple2(
				50 + (44 * $elm$core$Basics$sin(
					$elm$core$Basics$degrees((-135) + (270 * t)))),
				50 - (44 * $elm$core$Basics$cos(
					$elm$core$Basics$degrees((-135) + (270 * t)))));
		};
		var n = $elm$core$String$fromFloat;
		var _v0 = point(t1);
		var x1 = _v0.a;
		var y1 = _v0.b;
		var _v1 = point(t0);
		var x0 = _v1.a;
		var y0 = _v1.b;
		return 'M' + (n(x0) + (' ' + (n(y0) + ('A44 44 0 0 ' + (((_Utils_cmp(t1, t0) > 0) ? '1' : '0') + (' ' + (n(x1) + (' ' + n(y1)))))))));
	});
var $elm$svg$Svg$Attributes$d = _VirtualDom_attribute('d');
var $elm$svg$Svg$Attributes$fill = _VirtualDom_attribute('fill');
var $elm$svg$Svg$line = $elm$svg$Svg$trustedNode('line');
var $elm$svg$Svg$path = $elm$svg$Svg$trustedNode('path');
var $elm$svg$Svg$Attributes$strokeLinecap = _VirtualDom_attribute('stroke-linecap');
var $elm$svg$Svg$Attributes$strokeWidth = _VirtualDom_attribute('stroke-width');
var $elm$svg$Svg$Attributes$style = _VirtualDom_attribute('style');
var $elm$svg$Svg$Attributes$transform = _VirtualDom_attribute('transform');
var $author$project$Ui$Tokens$var = function (t) {
	return 'var(--' + (function () {
		switch (t) {
			case 0:
				return 'ink';
			case 1:
				return 'acc';
			case 2:
				return 'mod';
			case 3:
				return 'knob';
			case 4:
				return 'knob2';
			default:
				return 'knob-ptr';
		}
	}() + ')');
};
var $elm$svg$Svg$Attributes$x1 = _VirtualDom_attribute('x1');
var $elm$svg$Svg$Attributes$x2 = _VirtualDom_attribute('x2');
var $elm$svg$Svg$Attributes$y1 = _VirtualDom_attribute('y1');
var $elm$svg$Svg$Attributes$y2 = _VirtualDom_attribute('y2');
var $author$project$Ui$Knob$pointer = F2(
	function (fill, t) {
		return _Utils_ap(
			function () {
				if (!fill) {
					return _List_Nil;
				} else {
					return _List_fromArray(
						[
							A2(
							$elm$svg$Svg$path,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$d(
									A2($author$project$Ui$Knob$arc, 0.5, t)),
									$elm$svg$Svg$Attributes$fill('none'),
									$elm$svg$Svg$Attributes$strokeWidth('6'),
									$elm$svg$Svg$Attributes$style(
									'stroke:' + $author$project$Ui$Tokens$var(1))
								]),
							_List_Nil)
						]);
				}
			}(),
			_List_fromArray(
				[
					A2(
					$elm$svg$Svg$line,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$x1('50'),
							$elm$svg$Svg$Attributes$y1('50'),
							$elm$svg$Svg$Attributes$x2('50'),
							$elm$svg$Svg$Attributes$y2('20'),
							$elm$svg$Svg$Attributes$strokeWidth('6'),
							$elm$svg$Svg$Attributes$strokeLinecap('round'),
							$elm$svg$Svg$Attributes$style(
							'stroke:' + $author$project$Ui$Tokens$var(5)),
							$elm$svg$Svg$Attributes$transform(
							'rotate(' + ($elm$core$String$fromFloat((-135) + (270 * t)) + ' 50 50)'))
						]),
					_List_Nil)
				]));
	});
var $elm$svg$Svg$Attributes$r = _VirtualDom_attribute('r');
var $elm$svg$Svg$svg = $elm$svg$Svg$trustedNode('svg');
var $author$project$Ui$Tokens$Ink = 0;
var $author$project$Ui$Knob$tick = function (i) {
	var inner = (!A2($elm$core$Basics$modBy, 5, i)) ? 38 : 41;
	var a = $elm$core$Basics$degrees((-135) + (27 * i));
	return A2(
		$elm$svg$Svg$line,
		_List_fromArray(
			[
				$elm$svg$Svg$Attributes$x1(
				$elm$core$String$fromFloat(
					50 + (47 * $elm$core$Basics$sin(a)))),
				$elm$svg$Svg$Attributes$y1(
				$elm$core$String$fromFloat(
					50 - (47 * $elm$core$Basics$cos(a)))),
				$elm$svg$Svg$Attributes$x2(
				$elm$core$String$fromFloat(
					50 + (inner * $elm$core$Basics$sin(a)))),
				$elm$svg$Svg$Attributes$y2(
				$elm$core$String$fromFloat(
					50 - (inner * $elm$core$Basics$cos(a)))),
				$elm$svg$Svg$Attributes$strokeWidth(
				(!A2($elm$core$Basics$modBy, 5, i)) ? '3.5' : '2'),
				$elm$svg$Svg$Attributes$style(
				'stroke:' + $author$project$Ui$Tokens$var(0))
			]),
		_List_Nil);
};
var $elm$svg$Svg$Attributes$viewBox = _VirtualDom_attribute('viewBox');
var $author$project$Ui$Knob$face = F2(
	function (fill, at) {
		return A2(
			$elm$svg$Svg$svg,
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$viewBox('0 0 100 100')
				]),
			_Utils_ap(
				A2(
					$elm$core$List$map,
					$author$project$Ui$Knob$tick,
					A2($elm$core$List$range, 0, 10)),
				_Utils_ap(
					_List_fromArray(
						[
							A2(
							$elm$svg$Svg$circle,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$cx('50'),
									$elm$svg$Svg$Attributes$cy('50'),
									$elm$svg$Svg$Attributes$r('33'),
									$elm$svg$Svg$Attributes$style(
									'fill:' + $author$project$Ui$Tokens$var(3))
								]),
							_List_Nil),
							A2(
							$elm$svg$Svg$circle,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$cx('50'),
									$elm$svg$Svg$Attributes$cy('50'),
									$elm$svg$Svg$Attributes$r('26'),
									$elm$svg$Svg$Attributes$style(
									'fill:' + $author$project$Ui$Tokens$var(4))
								]),
							_List_Nil)
						]),
					function () {
						if (!at.$) {
							var t = at.a;
							return A2($author$project$Ui$Knob$pointer, fill, t);
						} else {
							return _List_Nil;
						}
					}())));
	});
var $author$project$Ui$Control$Reset = function (a) {
	return {$: 5, a: a};
};
var $author$project$Ui$Control$Grab = F3(
	function (a, b, c) {
		return {$: 0, a: a, b: b, c: c};
	});
var $author$project$Ui$Control$Down = 1;
var $author$project$Ui$Control$Step = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Ui$Control$Up = 0;
var $author$project$Ui$Control$arrow = F2(
	function (a, key) {
		switch (key) {
			case 'ArrowUp':
				return $elm$json$Json$Decode$succeed(
					_Utils_Tuple2(
						A2($author$project$Ui$Control$Step, a, 0),
						true));
			case 'ArrowRight':
				return $elm$json$Json$Decode$succeed(
					_Utils_Tuple2(
						A2($author$project$Ui$Control$Step, a, 0),
						true));
			case 'ArrowDown':
				return $elm$json$Json$Decode$succeed(
					_Utils_Tuple2(
						A2($author$project$Ui$Control$Step, a, 1),
						true));
			case 'ArrowLeft':
				return $elm$json$Json$Decode$succeed(
					_Utils_Tuple2(
						A2($author$project$Ui$Control$Step, a, 1),
						true));
			default:
				return $elm$json$Json$Decode$fail('not an arrow');
		}
	});
var $elm$virtual_dom$VirtualDom$MayPreventDefault = function (a) {
	return {$: 2, a: a};
};
var $elm$html$Html$Events$preventDefaultOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayPreventDefault(decoder));
	});
var $elm$html$Html$Attributes$tabindex = function (n) {
	return A2(
		_VirtualDom_attribute,
		'tabIndex',
		$elm$core$String$fromInt(n));
};
var $author$project$Ui$Control$wheel = F2(
	function (a, dy) {
		return (dy < 0) ? $elm$json$Json$Decode$succeed(
			_Utils_Tuple2(
				A2($author$project$Ui$Control$Step, a, 0),
				true)) : ((dy > 0) ? $elm$json$Json$Decode$succeed(
			_Utils_Tuple2(
				A2($author$project$Ui$Control$Step, a, 1),
				true)) : $elm$json$Json$Decode$fail('no roll'));
	});
var $author$project$Ui$Control$drag = F2(
	function (a, t) {
		return _List_fromArray(
			[
				$elm$html$Html$Attributes$tabindex(0),
				A2(
				$elm$html$Html$Attributes$attribute,
				'data-addr',
				$author$project$Addr$key(a)),
				A2(
				$elm$html$Html$Events$preventDefaultOn,
				'mousedown',
				A2(
					$elm$json$Json$Decode$map,
					function (y) {
						return _Utils_Tuple2(
							A3($author$project$Ui$Control$Grab, a, t, y),
							true);
					},
					A2($elm$json$Json$Decode$field, 'clientY', $elm$json$Json$Decode$float))),
				A2(
				$elm$html$Html$Events$preventDefaultOn,
				'wheel',
				A2(
					$elm$json$Json$Decode$andThen,
					$author$project$Ui$Control$wheel(a),
					A2($elm$json$Json$Decode$field, 'deltaY', $elm$json$Json$Decode$float))),
				A2(
				$elm$html$Html$Events$preventDefaultOn,
				'keydown',
				A2(
					$elm$json$Json$Decode$andThen,
					$author$project$Ui$Control$arrow(a),
					A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string)))
			]);
	});
var $elm$html$Html$Events$onDoubleClick = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'dblclick',
		$elm$json$Json$Decode$succeed(msg));
};
var $author$project$Ui$Control$grab = F2(
	function (a, t) {
		return A2(
			$elm$core$List$cons,
			$elm$html$Html$Events$onDoubleClick(
				$author$project$Ui$Control$Reset(a)),
			A2($author$project$Ui$Control$drag, a, t));
	});
var $author$project$Ui$Control$isBipolar = function (p) {
	return p === 1;
};
var $author$project$Ui$Control$mark = function (_v0) {
	var r = _v0;
	return r.Q;
};
var $author$project$Ui$Control$markAttrs = function (m) {
	switch (m.$) {
		case 0:
			return _List_Nil;
		case 1:
			var why = m.a;
			return _List_fromArray(
				[
					$elm$html$Html$Attributes$class('refused'),
					$elm$html$Html$Attributes$title('THE UNIT REFUSED: ' + why),
					A2($elm$html$Html$Attributes$attribute, 'aria-description', 'the unit refused: ' + why)
				]);
		default:
			var words = m.a;
			return _List_fromArray(
				[
					$elm$html$Html$Attributes$class('dimmed'),
					$elm$html$Html$Attributes$title('HELD, NOT STORED: ' + words),
					A2($elm$html$Html$Attributes$attribute, 'aria-description', 'held, not stored: ' + words)
				]);
	}
};
var $author$project$Ui$Control$norm = function (_v0) {
	var r = _v0;
	var _v1 = r.K;
	if (!_v1.$) {
		var k = _v1.a;
		return $elm$core$Maybe$Just(k.bI);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Ui$Knob$FromCentre = 1;
var $author$project$Ui$Knob$NoFill = 0;
var $author$project$Ui$Knob$polarityFill = function (p) {
	return $author$project$Ui$Control$isBipolar(p) ? 1 : 0;
};
var $author$project$Ui$Tokens$charsCount = function (_v0) {
	var n = _v0;
	return n;
};
var $author$project$Ui$Control$text = function (_v0) {
	var r = _v0;
	var _v1 = r.K;
	if (!_v1.$) {
		var k = _v1.a;
		return k.aD;
	} else {
		return '--';
	}
};
var $author$project$Ui$Control$readout = F2(
	function (chars, r) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('v', true),
							_Utils_Tuple2(
							'missing',
							_Utils_eq(
								$author$project$Ui$Control$norm(r),
								$elm$core$Maybe$Nothing))
						])),
					A2(
					$elm$html$Html$Attributes$style,
					'width',
					$elm$core$String$fromInt(
						$author$project$Ui$Tokens$charsCount(chars)) + 'ch'),
					$elm$html$Html$Attributes$title(
					$author$project$Ui$Control$text(r))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(
					$author$project$Ui$Control$text(r))
				]));
	});
var $author$project$Ui$Control$ariaValueText = $elm$html$Html$Attributes$attribute('aria-valuetext');
var $author$project$Ui$Control$slider = F2(
	function (label, r) {
		return _Utils_ap(
			_List_fromArray(
				[
					$author$project$Ui$Control$ariaRole('slider'),
					$author$project$Ui$Control$ariaLabel(label),
					$author$project$Ui$Control$ariaValueText(
					$author$project$Ui$Control$text(r)),
					A2($elm$html$Html$Attributes$attribute, 'aria-valuemin', '0'),
					A2($elm$html$Html$Attributes$attribute, 'aria-valuemax', '100')
				]),
			function () {
				var _v0 = $author$project$Ui$Control$norm(r);
				if (!_v0.$) {
					var n = _v0.a;
					return _List_fromArray(
						[
							A2(
							$elm$html$Html$Attributes$attribute,
							'aria-valuenow',
							$elm$core$String$fromInt(
								$elm$core$Basics$round(n * 100)))
						]);
				} else {
					return _List_Nil;
				}
			}());
	});
var $author$project$Ui$Tokens$LabelFace = 0;
var $author$project$Ui$Tokens$capitalPx = function (f) {
	switch (f) {
		case 0:
			return 7.2;
		case 1:
			return 7.5;
		case 2:
			return 9.3;
		case 3:
			return 7;
		default:
			return 9;
	}
};
var $author$project$Ui$Tokens$textPx = F2(
	function (f, s) {
		return $elm$core$Basics$ceiling(
			$elm$core$String$length(s) * $author$project$Ui$Tokens$capitalPx(f));
	});
var $author$project$Ui$Control$labelPx = function (label) {
	return A2($author$project$Ui$Tokens$textPx, 0, label) + 4;
};
var $author$project$Ui$Tokens$oneMore = function (_v0) {
	var n = _v0;
	return n + 1;
};
var $author$project$Ui$Control$snap16 = function (px) {
	return 16 * $elm$core$Basics$ceiling(px / 16);
};
var $author$project$Ui$Control$Width = $elm$core$Basics$identity;
var $author$project$Ui$Control$width = function (w) {
	return {
		cf: $author$project$Ui$Tokens$charsCount(w.cf),
		ba: A2($elm$core$Basics$max, 0, w.ba)
	};
};
var $author$project$Ui$Knob$width = function (_v0) {
	var c = _v0;
	return $author$project$Ui$Control$width(
		{
			cf: $author$project$Ui$Tokens$oneMore(c.cg),
			ba: $author$project$Ui$Control$snap16(
				A2(
					$elm$core$Basics$max,
					$author$project$Ui$Knob$diameter(c.dA) + 8,
					$author$project$Ui$Control$labelPx(c.ek)))
		});
};
var $author$project$Ui$Control$widthText = function (_v0) {
	var w = _v0;
	return 'max(' + ($elm$core$String$fromInt(w.ba) + ('px, ' + ($elm$core$String$fromInt(w.cf) + 'ch)')));
};
var $author$project$Ui$Control$widthStyle = function (w) {
	return A2(
		$elm$html$Html$Attributes$style,
		'width',
		$author$project$Ui$Control$widthText(w));
};
var $author$project$Ui$Knob$view = F2(
	function (config, r) {
		var c = config;
		var travel = function () {
			var _v0 = c.dA;
			if (!_v0) {
				return 0;
			} else {
				return 1;
			}
		}();
		var d = $elm$core$String$fromInt(
			$author$project$Ui$Knob$diameter(c.dA)) + 'px';
		return A3(
			$author$project$Ui$Control$cell,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2('hero', c.dA === 1),
								_Utils_Tuple2(
								'bip',
								$author$project$Ui$Control$isBipolar(c.ds))
							])),
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'missing',
								_Utils_eq(
									$author$project$Ui$Control$norm(r),
									$elm$core$Maybe$Nothing))
							])),
						$author$project$Ui$Control$widthStyle(
						$author$project$Ui$Knob$width(config))
					]),
				$author$project$Ui$Control$markAttrs(
					$author$project$Ui$Control$mark(r))),
			c.ek,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					A2(
						$elm$core$List$cons,
						$elm$html$Html$Attributes$class('kn'),
						A2(
							$elm$core$List$cons,
							A2($elm$html$Html$Attributes$style, 'width', d),
							A2(
								$elm$core$List$cons,
								A2($elm$html$Html$Attributes$style, 'height', d),
								_Utils_ap(
									A2($author$project$Ui$Control$slider, c.ek, r),
									A2($author$project$Ui$Control$grab, c.cQ, travel))))),
					_List_fromArray(
						[
							A2(
							$author$project$Ui$Knob$face,
							$author$project$Ui$Knob$polarityFill(c.ds),
							$author$project$Ui$Control$norm(r))
						])),
					A2($author$project$Ui$Control$readout, c.cg, r)
				]));
	});
var $author$project$View$EnginePage$when = F2(
	function (yes, f) {
		return yes ? f : $elm$core$Basics$identity;
	});
var $author$project$View$EnginePage$choiceKnob = F3(
	function (ctx, item, big) {
		return function (c) {
			return A2(
				$elm$html$Html$map,
				$author$project$View$EnginePage$Hand,
				A2(
					$author$project$Ui$Knob$view,
					c,
					A2($author$project$View$EnginePage$choiceReading, ctx.u, item.bN)));
		}(
			A3(
				$author$project$View$EnginePage$when,
				big,
				$author$project$Ui$Knob$hero,
				A2(
					$author$project$Ui$Knob$label,
					item.ek,
					A2(
						$author$project$Ui$Knob$new,
						item.bN.cQ,
						$author$project$Ui$Control$polarity(
							{de: 1, dj: 0})))));
	});
var $author$project$Ui$Menu$Config = $elm$core$Basics$identity;
var $author$project$Ui$Menu$InHeader = 1;
var $author$project$Ui$Menu$inHeader = function (_v0) {
	var c = _v0;
	return _Utils_update(
		c,
		{cv: 1});
};
var $author$project$Ui$Menu$label = F2(
	function (l, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{ek: l});
	});
var $author$project$Ui$Menu$InPanel = 0;
var $author$project$Ui$Control$optionList = function (_v0) {
	var first = _v0.a;
	var rest = _v0.b;
	return A2($elm$core$List$cons, first, rest);
};
var $author$project$Ui$Menu$new = F2(
	function (a, opts) {
		return {
			cQ: a,
			c5: function (_v0) {
				return $elm$core$Maybe$Nothing;
			},
			ek: '',
			bJ: $author$project$Ui$Control$optionList(opts),
			cv: 0
		};
	});
var $author$project$Ui$Control$Options = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Ui$Control$options = function (opts) {
	if (opts.b) {
		var first = opts.a;
		var rest = opts.b;
		return $elm$core$Maybe$Just(
			A2($author$project$Ui$Control$Options, first, rest));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Ui$Menu$Choose = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Ui$Menu$Close = {$: 1};
var $author$project$Ui$Menu$Open = function (a) {
	return {$: 0, a: a};
};
var $author$project$Ui$Menu$ariaBool = function (on) {
	return on ? 'true' : 'false';
};
var $author$project$Ui$Control$choiceAddr = function (a) {
	return A2(
		$elm$html$Html$Attributes$attribute,
		'data-choice',
		$author$project$Addr$key(a));
};
var $author$project$Ui$Menu$escape = function (key) {
	return (key === 'Escape') ? $elm$json$Json$Decode$succeed($author$project$Ui$Menu$Close) : $elm$json$Json$Decode$fail('not escape');
};
var $elm$json$Json$Encode$float = _Json_wrap;
var $author$project$Ui$Screen$focusIndex = function (f) {
	switch (f) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		case 3:
			return 3;
		case 4:
			return 4;
		default:
			return 5;
	}
};
var $author$project$Ui$Screen$regionName = function (r) {
	switch (r.$) {
		case 0:
			return 'screen';
		case 1:
			return 'glyph';
		default:
			return 'padicon';
	}
};
var $author$project$Ui$Screen$targetName = function (t) {
	if (!t.$) {
		var e = t.a;
		return $author$project$Unit$engineName(e);
	} else {
		return 'MIXER';
	}
};
var $author$project$Ui$Screen$encodeSpec = function (s) {
	return $elm$json$Json$Encode$object(
		_Utils_ap(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'engine',
					$elm$json$Json$Encode$string(
						$author$project$Ui$Screen$targetName(s.o))),
					_Utils_Tuple2(
					'page',
					$elm$json$Json$Encode$int(
						$author$project$Protocol$pageNoToInt(s.bM))),
					_Utils_Tuple2(
					'region',
					$elm$json$Json$Encode$string(
						$author$project$Ui$Screen$regionName(s.T))),
					_Utils_Tuple2(
					'focus',
					A2(
						$elm$core$Maybe$withDefault,
						$elm$json$Json$Encode$null,
						A2(
							$elm$core$Maybe$map,
							A2($elm$core$Basics$composeR, $author$project$Ui$Screen$focusIndex, $elm$json$Json$Encode$int),
							s.X))),
					_Utils_Tuple2(
					'pad',
					A2(
						$elm$core$Maybe$withDefault,
						$elm$json$Json$Encode$null,
						A2(
							$elm$core$Maybe$map,
							A2($elm$core$Basics$composeR, $author$project$Ui$Pad$number, $elm$json$Json$Encode$int),
							s.aa))),
					_Utils_Tuple2(
					'vals',
					A2(
						$elm$json$Json$Encode$list,
						function (_v0) {
							var a = _v0.a;
							var v = _v0.b;
							return A2(
								$elm$json$Json$Encode$list,
								$elm$core$Basics$identity,
								_List_fromArray(
									[
										$elm$json$Json$Encode$string(
										$author$project$Addr$key(a)),
										$elm$json$Json$Encode$float(v)
									]));
						},
						s.dL))
				]),
			_Utils_ap(
				s.W ? _List_fromArray(
					[
						_Utils_Tuple2(
						'animate',
						$elm$json$Json$Encode$bool(true))
					]) : _List_Nil,
				function () {
					var _v1 = s.T;
					switch (_v1.$) {
						case 1:
							var frame = _v1.a;
							return _List_fromArray(
								[
									_Utils_Tuple2(
									'frame',
									A2(
										$elm$json$Json$Encode$list,
										$elm$json$Json$Encode$int,
										_List_fromArray(
											[frame.dM, frame.c6])))
								]);
						case 0:
							return _List_Nil;
						default:
							return _List_Nil;
					}
				}())));
};
var $elm$html$Html$Attributes$alt = $elm$html$Html$Attributes$stringProperty('alt');
var $author$project$Ui$Screen$crop = function (g) {
	switch (g.$) {
		case 0:
			return {fF: 'algo_chart', c6: 112, dM: 176};
		case 1:
			return {fF: 'op_wave', c6: 53, dM: 162};
		case 2:
			return {fF: 'env_a', c6: 89, dM: 128};
		case 3:
			return {fF: 'env_b', c6: 89, dM: 128};
		case 4:
			return {fF: 'lfo_classic', c6: 53, dM: 162};
		case 5:
			return {fF: 'flt_clean', c6: 89, dM: 128};
		case 6:
			return {fF: 'va_scope', c6: 53, dM: 162};
		default:
			var p = g.a;
			return {
				fF: 'pad' + $elm$core$String$fromInt(
					$author$project$Ui$Pad$number(p)),
				c6: 51,
				dM: 56
			};
	}
};
var $elm$html$Html$img = _VirtualDom_node('img');
var $elm$html$Html$Attributes$src = function (url) {
	return A2(
		$elm$html$Html$Attributes$stringProperty,
		'src',
		_VirtualDom_noJavaScriptOrHtmlUri(url));
};
var $author$project$Ui$Screen$image = F2(
	function (what, g) {
		return A2(
			$elm$html$Html$img,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$src(
					'glyphs/' + ($author$project$Ui$Screen$crop(g).fF + '.png')),
					$elm$html$Html$Attributes$alt(what)
				]),
			_List_Nil);
	});
var $elm$virtual_dom$VirtualDom$node = function (tag) {
	return _VirtualDom_node(
		_VirtualDom_noScript(tag));
};
var $elm$html$Html$node = $elm$virtual_dom$VirtualDom$node;
var $author$project$Ui$Screen$PadIcon = function (a) {
	return {$: 7, a: a};
};
var $author$project$Ui$Screen$size = function (art) {
	if (!art.$) {
		var g = art.a;
		return _Utils_Tuple2(
			$author$project$Ui$Screen$crop(g).dM,
			$author$project$Ui$Screen$crop(g).c6);
	} else {
		var d = art.a;
		var _v1 = _Utils_Tuple2(d.T, d.gp);
		switch (_v1.a.$) {
			case 2:
				var p = _v1.a.a;
				return _Utils_Tuple2(
					$author$project$Ui$Screen$crop(
						$author$project$Ui$Screen$PadIcon(p)).dM,
					$author$project$Ui$Screen$crop(
						$author$project$Ui$Screen$PadIcon(p)).c6);
			case 0:
				if (!_v1.b) {
					var _v2 = _v1.a;
					var _v3 = _v1.b;
					return _Utils_Tuple2(240, 68);
				} else {
					var _v4 = _v1.a;
					var _v5 = _v1.b;
					return _Utils_Tuple2(240, 158);
				}
			default:
				var frame = _v1.a.a;
				return _Utils_Tuple2(frame.dM, frame.c6);
		}
	}
};
var $author$project$Ui$Screen$spec = function (_v0) {
	var c = _v0;
	var _v1 = c.aG;
	if (_v1.$ === 1) {
		var d = _v1.a;
		return $elm$core$Maybe$Just(
			{W: c.W, o: c.o, X: d.X, aa: d.aa, bM: d.bM, T: d.T, dL: c.G});
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Ui$Control$pxWidth = function (px) {
	return {
		cf: 0,
		ba: A2($elm$core$Basics$max, 0, px)
	};
};
var $author$project$Ui$Screen$width = function (_v0) {
	var c = _v0;
	return $author$project$Ui$Control$pxWidth(
		$author$project$Ui$Screen$size(c.aG).a * c.aZ);
};
var $author$project$Ui$Screen$view = function (config) {
	var c = config;
	var _v0 = $author$project$Ui$Screen$size(c.aG);
	var w = _v0.a;
	var h = _v0.b;
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('screen'),
				$author$project$Ui$Control$widthStyle(
				$author$project$Ui$Screen$width(config)),
				A2(
				$elm$html$Html$Attributes$style,
				'aspect-ratio',
				$elm$core$String$fromInt(w) + (' / ' + $elm$core$String$fromInt(h)))
			]),
		_List_fromArray(
			[
				function () {
				var _v1 = $author$project$Ui$Screen$spec(config);
				if (!_v1.$) {
					var s = _v1.a;
					return A3(
						$elm$html$Html$node,
						'chimera-screen',
						_List_fromArray(
							[
								A2(
								$elm$html$Html$Attributes$attribute,
								'spec',
								A2(
									$elm$json$Json$Encode$encode,
									0,
									$author$project$Ui$Screen$encodeSpec(s)))
							]),
						A2(
							$elm$core$Maybe$withDefault,
							_List_Nil,
							A2(
								$elm$core$Maybe$map,
								A2(
									$elm$core$Basics$composeR,
									$author$project$Ui$Screen$image(c.L),
									$elm$core$List$singleton),
								c.bz)));
				} else {
					var _v2 = c.aG;
					if (!_v2.$) {
						var g = _v2.a;
						return A2($author$project$Ui$Screen$image, c.L, g);
					} else {
						return $elm$html$Html$text('');
					}
				}
			}(),
				(c.L === '') ? $elm$html$Html$text('') : A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('cap')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(c.L)
					]))
			]));
};
var $author$project$Ui$Tokens$chars = function (n) {
	return (n >= 1) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
};
var $elm$core$List$maximum = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(
			A3($elm$core$List$foldl, $elm$core$Basics$max, x, xs));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Ui$Menu$widest = function (opts) {
	return A2(
		$elm$core$Maybe$withDefault,
		$author$project$Ui$Tokens$readoutChars,
		A2(
			$elm$core$Maybe$andThen,
			$author$project$Ui$Tokens$chars,
			$elm$core$List$maximum(
				A2(
					$elm$core$List$map,
					$elm$core$String$length,
					A2(
						$elm$core$List$cons,
						'--',
						A2($elm$core$List$map, $elm$core$Tuple$second, opts))))));
};
var $author$project$Ui$Tokens$HeaderValueFace = 4;
var $author$project$Ui$Menu$width = function (_v0) {
	var c = _v0;
	var _v1 = c.cv;
	if (!_v1) {
		return $author$project$Ui$Control$width(
			{
				cf: $author$project$Ui$Tokens$oneMore(
					$author$project$Ui$Tokens$oneMore(
						$author$project$Ui$Menu$widest(c.bJ))),
				ba: $author$project$Ui$Control$snap16(
					A2(
						$elm$core$Basics$max,
						56,
						$author$project$Ui$Control$labelPx(c.ek)))
			});
	} else {
		return $author$project$Ui$Control$pxWidth(
			($author$project$Ui$Control$labelPx(c.ek) + 34) + A2(
				$author$project$Ui$Tokens$textPx,
				4,
				A2(
					$elm$core$String$repeat,
					$author$project$Ui$Tokens$charsCount(
						$author$project$Ui$Menu$widest(c.bJ)),
					'M')));
	}
};
var $author$project$Ui$Menu$view = F3(
	function (config, state, ch) {
		var c = config;
		var open = _Utils_eq(
			state,
			$author$project$Ui$Menu$Showing(c.cQ));
		var popup = open ? A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('pop'),
					$author$project$Ui$Control$ariaRole('listbox'),
					$author$project$Ui$Control$ariaLabel(c.ek)
				]),
			A2(
				$elm$core$List$map,
				function (_v1) {
					var i = _v1.a;
					var w = _v1.b;
					return A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2(
										'on',
										_Utils_eq(
											$elm$core$Maybe$Just(i),
											$author$project$Ui$Control$current(ch)))
									])),
								$author$project$Ui$Control$ariaRole('option'),
								A2(
								$elm$html$Html$Attributes$attribute,
								'aria-selected',
								$author$project$Ui$Menu$ariaBool(
									_Utils_eq(
										$elm$core$Maybe$Just(i),
										$author$project$Ui$Control$current(ch)))),
								$elm$html$Html$Events$onClick(
								A2($author$project$Ui$Menu$Choose, c.cQ, i))
							]),
						function () {
							var _v2 = c.c5(i);
							if (!_v2.$) {
								var g = _v2.a;
								return _List_fromArray(
									[
										$author$project$Ui$Screen$view(g),
										$elm$html$Html$text(w)
									]);
							} else {
								return _List_fromArray(
									[
										$elm$html$Html$text(w)
									]);
							}
						}());
				},
				c.bJ)) : $elm$html$Html$text('');
		var toggle = $elm$html$Html$Events$onClick(
			open ? $author$project$Ui$Menu$Close : $author$project$Ui$Menu$Open(c.cQ));
		var popupAttrs = _List_fromArray(
			[
				A2($elm$html$Html$Attributes$attribute, 'aria-haspopup', 'listbox'),
				A2(
				$elm$html$Html$Attributes$attribute,
				'aria-expanded',
				$author$project$Ui$Menu$ariaBool(open)),
				toggle
			]);
		var onEscape = open ? A2(
			$elm$html$Html$Events$on,
			'keydown',
			A2(
				$elm$json$Json$Decode$andThen,
				$author$project$Ui$Menu$escape,
				A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string))) : $elm$html$Html$Attributes$class('');
		var name = A2($author$project$Ui$Control$choiceText, c.bJ, ch);
		var _v0 = c.cv;
		if (!_v0) {
			return A3(
				$author$project$Ui$Control$cell,
				A2(
					$elm$core$List$cons,
					$elm$html$Html$Attributes$class('mnc'),
					A2(
						$elm$core$List$cons,
						$author$project$Ui$Control$choiceAddr(c.cQ),
						A2(
							$elm$core$List$cons,
							onEscape,
							A2(
								$elm$core$List$cons,
								$author$project$Ui$Control$widthStyle(
									$author$project$Ui$Menu$width(config)),
								$author$project$Ui$Control$markAttrs(
									$author$project$Ui$Control$chosenMark(ch)))))),
				c.ek,
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						A2(
							$elm$core$List$cons,
							$elm$html$Html$Attributes$class('mn'),
							popupAttrs),
						_List_fromArray(
							[
								$elm$html$Html$text(name)
							])),
						popup
					]));
		} else {
			return A2(
				$elm$html$Html$div,
				A2(
					$elm$core$List$cons,
					$elm$html$Html$Attributes$class('hmn'),
					A2(
						$elm$core$List$cons,
						$author$project$Ui$Control$choiceAddr(c.cQ),
						A2(
							$elm$core$List$cons,
							onEscape,
							A2(
								$elm$core$List$cons,
								$author$project$Ui$Control$widthStyle(
									$author$project$Ui$Menu$width(config)),
								$author$project$Ui$Control$markAttrs(
									$author$project$Ui$Control$chosenMark(ch)))))),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						A2(
							$elm$core$List$cons,
							$elm$html$Html$Attributes$class('hbtn'),
							popupAttrs),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$b,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(c.ek)
									])),
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										A2(
										$elm$html$Html$Attributes$style,
										'width',
										$elm$core$String$fromInt(
											$author$project$Ui$Tokens$charsCount(
												$author$project$Ui$Menu$widest(c.bJ))) + 'ch')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(name)
									]))
							])),
						popup
					]));
		}
	});
var $author$project$View$EnginePage$menuOf = F3(
	function (ctx, header, item) {
		var _v0 = $author$project$Ui$Control$options(item.bN.bJ);
		if (!_v0.$) {
			var opts = _v0.a;
			return A2(
				$elm$html$Html$map,
				$author$project$View$EnginePage$MenuMsg,
				A3(
					$author$project$Ui$Menu$view,
					A3(
						$author$project$View$EnginePage$when,
						header,
						$author$project$Ui$Menu$inHeader,
						A2(
							$author$project$Ui$Menu$label,
							item.ek,
							A2($author$project$Ui$Menu$new, item.bN.cQ, opts))),
					ctx.bf.bF,
					A2($author$project$View$EnginePage$chosen, ctx.u, item.bN)));
		} else {
			return A3($author$project$View$EnginePage$choiceKnob, ctx, item, false);
		}
	});
var $author$project$Ui$Tokens$SelectorFace = 3;
var $author$project$Ui$Selector$geometry = function (opts) {
	var widest = A2(
		$elm$core$Maybe$withDefault,
		0,
		$elm$core$List$maximum(
			A2(
				$elm$core$List$map,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$Tuple$second,
					$author$project$Ui$Tokens$textPx(3)),
				opts)));
	var n = $elm$core$List$length(opts);
	var radius = (n > 5) ? 50 : 40;
	return {
		c6: (2 * radius) + 18,
		bR: radius,
		dC: (n > 5) ? 270 : A2($elm$core$Basics$min, 240, 60 * (n - 1)),
		dM: (2 * (radius + ((widest + 8) / 2))) + 4
	};
};
var $author$project$Ui$Selector$width = function (_v0) {
	var c = _v0;
	return $author$project$Ui$Control$pxWidth(
		$author$project$Ui$Control$snap16(
			A2(
				$elm$core$Basics$max,
				$author$project$Ui$Control$labelPx(c.ek),
				$elm$core$Basics$ceiling(
					$author$project$Ui$Selector$geometry(c.bJ).dM))));
};
var $author$project$Ui$Selector$view = F2(
	function (config, ch) {
		var c = config;
		var px = function (v) {
			return $elm$core$String$fromFloat(v) + 'px';
		};
		var n = $elm$core$List$length(c.bJ);
		var here = A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$first,
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (_v1) {
						var _v2 = _v1.b;
						var i = _v2.a;
						return _Utils_eq(
							$elm$core$Maybe$Just(i),
							$author$project$Ui$Control$current(ch));
					},
					A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, c.bJ))));
		var g = $author$project$Ui$Selector$geometry(c.bJ);
		var cy = g.bR + 12;
		var cx = g.dM / 2;
		var angle = function (i) {
			return ((-g.dC) / 2) + ((g.dC * i) / A2($elm$core$Basics$max, 1, n - 1));
		};
		return A3(
			$author$project$Ui$Control$cell,
			A2(
				$elm$core$List$cons,
				$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('slc', true),
							_Utils_Tuple2(
							'unlisted',
							_Utils_eq(
								$author$project$Ui$Control$choice(ch),
								$author$project$Ui$Control$NotInList)),
							_Utils_Tuple2(
							'missing',
							_Utils_eq(
								$author$project$Ui$Control$choice(ch),
								$author$project$Ui$Control$NoValue))
						])),
				A2(
					$elm$core$List$cons,
					$author$project$Ui$Control$choiceAddr(c.cQ),
					A2(
						$elm$core$List$cons,
						$author$project$Ui$Control$widthStyle(
							$author$project$Ui$Selector$width(config)),
						$author$project$Ui$Control$markAttrs(
							$author$project$Ui$Control$chosenMark(ch))))),
			c.ek,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('sl'),
							A2(
							$elm$html$Html$Attributes$style,
							'width',
							px(g.dM)),
							A2(
							$elm$html$Html$Attributes$style,
							'height',
							px(g.c6)),
							$author$project$Ui$Control$ariaRole('radiogroup'),
							$author$project$Ui$Control$ariaLabel(c.ek)
						]),
					A2(
						$elm$core$List$cons,
						A2(
							$elm$html$Html$div,
							_Utils_ap(
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('kn'),
										A2($elm$html$Html$Attributes$style, 'width', '34px'),
										A2($elm$html$Html$Attributes$style, 'height', '34px'),
										A2(
										$elm$html$Html$Attributes$style,
										'left',
										px(cx - 17)),
										A2(
										$elm$html$Html$Attributes$style,
										'top',
										px(cy - 17))
									]),
								A2($author$project$Ui$Control$grab, c.cQ, 0)),
							_List_fromArray(
								[
									A2(
									$author$project$Ui$Knob$face,
									0,
									A2(
										$elm$core$Maybe$map,
										function (k) {
											return (angle(k) + 135) / 270;
										},
										here))
								])),
						A2(
							$elm$core$List$indexedMap,
							F2(
								function (k, _v0) {
									var i = _v0.a;
									var w = _v0.b;
									return A2(
										$elm$html$Html$button,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$classList(
												_List_fromArray(
													[
														_Utils_Tuple2(
														'on',
														_Utils_eq(
															$elm$core$Maybe$Just(i),
															$author$project$Ui$Control$current(ch)))
													])),
												$author$project$Ui$Control$ariaRole('radio'),
												$author$project$Ui$Control$ariaChecked(
												_Utils_eq(
													$elm$core$Maybe$Just(i),
													$author$project$Ui$Control$current(ch))),
												A2(
												$elm$html$Html$Attributes$style,
												'left',
												px(
													cx + ((g.bR + 4) * $elm$core$Basics$sin(
														$elm$core$Basics$degrees(
															angle(k)))))),
												A2(
												$elm$html$Html$Attributes$style,
												'top',
												px(
													cy - ((g.bR - 4) * $elm$core$Basics$cos(
														$elm$core$Basics$degrees(
															angle(k)))))),
												$elm$html$Html$Events$onClick(
												A2($author$project$Ui$Control$Pick, c.cQ, i))
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(w)
											]));
								}),
							c.bJ)))
				]));
	});
var $author$project$Ui$Toggle$options = function (p) {
	if (!p.$) {
		var x = p.a;
		var y = p.b;
		return _List_fromArray(
			[x, y]);
	} else {
		var x = p.a;
		var y = p.b;
		var z = p.c;
		return _List_fromArray(
			[x, y, z]);
	}
};
var $author$project$Ui$Tokens$ToggleFace = 1;
var $author$project$Ui$Toggle$wordPx = function (w) {
	return A2($author$project$Ui$Tokens$textPx, 1, w) + 4;
};
var $author$project$Ui$Toggle$width = function (_v0) {
	var c = _v0;
	var widest = A2(
		$elm$core$Maybe$withDefault,
		0,
		$elm$core$List$maximum(
			A2(
				$elm$core$List$map,
				A2($elm$core$Basics$composeR, $elm$core$Tuple$second, $author$project$Ui$Toggle$wordPx),
				$author$project$Ui$Toggle$options(c.bQ))));
	return $author$project$Ui$Control$pxWidth(
		$author$project$Ui$Control$snap16(
			A2(
				$elm$core$Basics$max,
				$author$project$Ui$Control$labelPx(c.ek),
				(14 + 6) + widest)));
};
var $author$project$Ui$Toggle$view = F2(
	function (config, ch) {
		var c = config;
		var opts = $author$project$Ui$Toggle$options(c.bQ);
		var n = $elm$core$List$length(opts);
		var here = A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$first,
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (_v9) {
						var _v10 = _v9.b;
						var i = _v10.a;
						return _Utils_eq(
							$elm$core$Maybe$Just(i),
							$author$project$Ui$Control$current(ch));
					},
					A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, opts))));
		var next = function () {
			if (!here.$) {
				var k = here.a;
				return $elm$core$List$head(
					A2(
						$elm$core$List$drop,
						A2($elm$core$Basics$modBy, n, k + 1),
						opts));
			} else {
				return $elm$core$List$head(opts);
			}
		}();
		var ball = function () {
			var _v3 = _Utils_Tuple2(c.bQ, here);
			_v3$2:
			while (true) {
				if (_v3.b.$ === 1) {
					var _v4 = _v3.b;
					return 'none';
				} else {
					if (!_v3.a.$) {
						if (!_v3.b.a) {
							break _v3$2;
						} else {
							var _v6 = _v3.a;
							return 'b';
						}
					} else {
						switch (_v3.b.a) {
							case 1:
								var _v5 = _v3.a;
								return 'm';
							case 0:
								break _v3$2;
							default:
								var _v7 = _v3.a;
								return 'b';
						}
					}
				}
			}
			return 't';
		}();
		return A3(
			$author$project$Ui$Control$cell,
			A2(
				$elm$core$List$cons,
				$elm$html$Html$Attributes$class('tgc'),
				A2(
					$elm$core$List$cons,
					$author$project$Ui$Control$choiceAddr(c.cQ),
					A2(
						$elm$core$List$cons,
						$author$project$Ui$Control$widthStyle(
							$author$project$Ui$Toggle$width(config)),
						$author$project$Ui$Control$markAttrs(
							$author$project$Ui$Control$chosenMark(ch))))),
			c.ek,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$classList(
							_List_fromArray(
								[
									_Utils_Tuple2('tg', true),
									_Utils_Tuple2('n3', n === 3)
								])),
							$author$project$Ui$Control$ariaRole('radiogroup'),
							$author$project$Ui$Control$ariaLabel(c.ek)
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_Utils_ap(
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('lv'),
										A2($elm$html$Html$Attributes$attribute, 'data-p', ball),
										$author$project$Ui$Control$ariaLabel(c.ek + ': next')
									]),
								function () {
									if (!next.$) {
										var _v1 = next.a;
										var i = _v1.a;
										return _List_fromArray(
											[
												$elm$html$Html$Events$onClick(
												A2($author$project$Ui$Control$Pick, c.cQ, i))
											]);
									} else {
										return _List_Nil;
									}
								}()),
							_List_Nil),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('tw')
								]),
							A2(
								$elm$core$List$map,
								function (_v2) {
									var i = _v2.a;
									var w = _v2.b;
									return A2(
										$elm$html$Html$button,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$classList(
												_List_fromArray(
													[
														_Utils_Tuple2(
														'on',
														_Utils_eq(
															$elm$core$Maybe$Just(i),
															$author$project$Ui$Control$current(ch)))
													])),
												$author$project$Ui$Control$ariaRole('radio'),
												$author$project$Ui$Control$ariaChecked(
												_Utils_eq(
													$elm$core$Maybe$Just(i),
													$author$project$Ui$Control$current(ch))),
												A2(
												$elm$html$Html$Attributes$style,
												'width',
												$elm$core$String$fromInt(
													$author$project$Ui$Toggle$wordPx(w)) + 'px'),
												$elm$html$Html$Events$onClick(
												A2($author$project$Ui$Control$Pick, c.cQ, i))
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(w)
											]));
								},
								opts))
						]))
				]));
	});
var $author$project$View$EnginePage$autoChoice = F2(
	function (ctx, item) {
		var p = item.bN;
		var now = A2($author$project$View$EnginePage$chosen, ctx.u, p);
		var _v0 = _Utils_Tuple2(
			A2($author$project$Ui$Toggle$fromOptions, p.cQ, p.bJ),
			A2($author$project$Ui$Selector$fromOptions, p.cQ, p.bJ));
		if (!_v0.a.$) {
			var t = _v0.a.a;
			return A2(
				$elm$html$Html$map,
				$author$project$View$EnginePage$Hand,
				A2(
					$author$project$Ui$Toggle$view,
					A2($author$project$Ui$Toggle$label, item.ek, t),
					now));
		} else {
			if (!_v0.b.$) {
				var _v1 = _v0.a;
				var sl = _v0.b.a;
				return A2(
					$elm$html$Html$map,
					$author$project$View$EnginePage$Hand,
					A2(
						$author$project$Ui$Selector$view,
						A2($author$project$Ui$Selector$label, item.ek, sl),
						now));
			} else {
				var _v2 = _v0.a;
				var _v3 = _v0.b;
				return A3($author$project$View$EnginePage$menuOf, ctx, false, item);
			}
		}
	});
var $author$project$Ui$Fader$Config = $elm$core$Basics$identity;
var $author$project$Ui$Fader$Tall = 1;
var $author$project$Ui$Fader$hero = function (_v0) {
	var c = _v0;
	return _Utils_update(
		c,
		{dA: 1});
};
var $author$project$Ui$Fader$label = F2(
	function (l, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{ek: l});
	});
var $author$project$Ui$Fader$Regular = 0;
var $author$project$Ui$Fader$new = F2(
	function (a, p) {
		return {cQ: a, cg: $author$project$Ui$Tokens$readoutChars, ek: '', ds: p, dA: 0};
	});
var $author$project$Ui$Control$refused = F2(
	function (why, _v0) {
		var r = _v0;
		return _Utils_update(
			r,
			{
				Q: $author$project$Ui$Control$Refused(why)
			});
	});
var $author$project$View$EnginePage$reading = F2(
	function (m, p) {
		var r = function () {
			var _v1 = A2($author$project$Model$shown, p.cQ, m);
			if (!_v1.$) {
				var v = _v1.a;
				return A2($author$project$Ui$Control$reading, v.bI, v.aD);
			} else {
				return $author$project$Ui$Control$missing;
			}
		}();
		var _v0 = A2($author$project$Model$refusal, p.cQ, m);
		if (!_v0.$) {
			var why = _v0.a;
			return A2($author$project$Ui$Control$refused, why, r);
		} else {
			return r;
		}
	});
var $author$project$Ui$Control$Fader = 2;
var $author$project$Ui$Fader$width = function (_v0) {
	var c = _v0;
	return $author$project$Ui$Control$width(
		{
			cf: $author$project$Ui$Tokens$oneMore(c.cg),
			ba: $author$project$Ui$Control$snap16(
				A2(
					$elm$core$Basics$max,
					44,
					$author$project$Ui$Control$labelPx(c.ek)))
		});
};
var $author$project$Ui$Fader$view = F2(
	function (config, r) {
		var c = config;
		var at = function (x) {
			return 'calc(4px + (100% - 21px) * ' + ($elm$core$String$fromFloat(x) + ')');
		};
		return A3(
			$author$project$Ui$Control$cell,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2('hero', c.dA === 1),
								_Utils_Tuple2(
								'bip',
								$author$project$Ui$Control$isBipolar(c.ds))
							])),
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'missing',
								_Utils_eq(
									$author$project$Ui$Control$norm(r),
									$elm$core$Maybe$Nothing))
							])),
						$author$project$Ui$Control$widthStyle(
						$author$project$Ui$Fader$width(config))
					]),
				$author$project$Ui$Control$markAttrs(
					$author$project$Ui$Control$mark(r))),
			c.ek,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					A2(
						$elm$core$List$cons,
						$elm$html$Html$Attributes$class('fd'),
						_Utils_ap(
							A2($author$project$Ui$Control$slider, c.ek, r),
							A2($author$project$Ui$Control$grab, c.cQ, 2))),
					A2(
						$elm$core$List$cons,
						A2(
							$elm$html$Html$i,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('tk')
								]),
							_List_Nil),
						function () {
							var _v0 = $author$project$Ui$Control$norm(r);
							if (!_v0.$) {
								var t = _v0.a;
								return _Utils_ap(
									$author$project$Ui$Control$isBipolar(c.ds) ? _List_fromArray(
										[
											A2(
											$elm$html$Html$i,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('fill'),
													A2(
													$elm$html$Html$Attributes$style,
													'bottom',
													at(
														A2($elm$core$Basics$min, t, 0.5))),
													A2(
													$elm$html$Html$Attributes$style,
													'top',
													'calc(100% - ' + (at(
														A2($elm$core$Basics$max, t, 0.5)) + ')'))
												]),
											_List_Nil)
										]) : _List_Nil,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$b,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('cap'),
													A2(
													$elm$html$Html$Attributes$style,
													'bottom',
													at(t))
												]),
											_List_Nil)
										]));
							} else {
								return _List_Nil;
							}
						}())),
					A2($author$project$Ui$Control$readout, c.cg, r)
				]));
	});
var $author$project$View$EnginePage$contFader = F3(
	function (ctx, item, big) {
		return function (c) {
			return A2(
				$elm$html$Html$map,
				$author$project$View$EnginePage$Hand,
				A2(
					$author$project$Ui$Fader$view,
					c,
					A2($author$project$View$EnginePage$reading, ctx.u, item.bN)));
		}(
			A3(
				$author$project$View$EnginePage$when,
				big,
				$author$project$Ui$Fader$hero,
				A2(
					$author$project$Ui$Fader$label,
					item.ek,
					A2(
						$author$project$Ui$Fader$new,
						item.bN.cQ,
						$author$project$Ui$Control$polarity(item.bN)))));
	});
var $author$project$View$EnginePage$contKnob = F3(
	function (ctx, item, big) {
		return function (c) {
			return A2(
				$elm$html$Html$map,
				$author$project$View$EnginePage$Hand,
				A2(
					$author$project$Ui$Knob$view,
					c,
					A2($author$project$View$EnginePage$reading, ctx.u, item.bN)));
		}(
			A3(
				$author$project$View$EnginePage$when,
				big,
				$author$project$Ui$Knob$hero,
				A2(
					$author$project$Ui$Knob$label,
					item.ek,
					A2(
						$author$project$Ui$Knob$new,
						item.bN.cQ,
						$author$project$Ui$Control$polarity(item.bN)))));
	});
var $author$project$View$EnginePage$control = F2(
	function (ctx, _v0) {
		var item = _v0.a;
		var as_ = _v0.b;
		var p = item.bN;
		if ($author$project$View$EnginePage$isChoice(p)) {
			switch (as_) {
				case 1:
					return A3($author$project$View$EnginePage$choiceKnob, ctx, item, false);
				case 2:
					return A3($author$project$View$EnginePage$choiceKnob, ctx, item, true);
				case 5:
					return A3($author$project$View$EnginePage$menuOf, ctx, false, item);
				case 0:
					return A2($author$project$View$EnginePage$autoChoice, ctx, item);
				case 3:
					return A2($author$project$View$EnginePage$autoChoice, ctx, item);
				default:
					return A2($author$project$View$EnginePage$autoChoice, ctx, item);
			}
		} else {
			switch (as_) {
				case 1:
					return A3($author$project$View$EnginePage$contKnob, ctx, item, false);
				case 2:
					return A3($author$project$View$EnginePage$contKnob, ctx, item, true);
				case 3:
					return A3($author$project$View$EnginePage$contFader, ctx, item, false);
				case 4:
					return A3($author$project$View$EnginePage$contFader, ctx, item, true);
				case 5:
					return A3($author$project$View$EnginePage$contKnob, ctx, item, false);
				default:
					var _v3 = p.cB;
					if (_v3 === 1) {
						return A3($author$project$View$EnginePage$contKnob, ctx, item, false);
					} else {
						return A3($author$project$View$EnginePage$contFader, ctx, item, false);
					}
			}
		}
	});
var $author$project$View$EnginePage$PadBay = function (a) {
	return {$: 1, a: a};
};
var $author$project$View$EnginePage$PartBay = {$: 0};
var $author$project$Ui$Module$group = F2(
	function (title, items) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('grp')
				]),
			A2(
				$elm$core$List$cons,
				(title === '') ? $elm$html$Html$text('') : A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('gt')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(title)
						])),
				items));
	});
var $author$project$View$EnginePage$padBay = F2(
	function (m, p) {
		var routes = A2($author$project$View$EnginePage$routesNow, m, p);
		var options = function (f) {
			return A2(
				$elm$core$Maybe$withDefault,
				_List_Nil,
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.bJ;
					},
					A2(
						$elm$core$Maybe$andThen,
						function (r) {
							return A2(
								$author$project$View$EnginePage$paramOf,
								m,
								f(r.aC));
						},
						$elm$core$List$head(routes))));
		};
		return A3(
			$elm$core$List$foldl,
			$author$project$Ui$Routes$add,
			A2(
				$author$project$Ui$Routes$new,
				A2(
					$elm$core$List$map,
					$author$project$Ui$Routes$source,
					options(
						function ($) {
							return $.dB;
						})),
				A2(
					$elm$core$List$map,
					$author$project$Ui$Routes$dest,
					options(
						function ($) {
							return $.cZ;
						}))),
			A2(
				$elm$core$List$filterMap,
				function (r) {
					var _v0 = _Utils_Tuple3(
						r.a8,
						_Utils_Tuple2(r.c3, r.dK),
						A2(
							$elm$core$Maybe$andThen,
							function (ap) {
								return A2($author$project$Model$shown, ap.cQ, m);
							},
							r.cR));
					if (((_v0.a && (!_v0.b.a.$)) && (!_v0.b.b.$)) && (!_v0.c.$)) {
						var _v1 = _v0.b;
						var from = _v1.a.a;
						var to = _v1.b.a;
						var v = _v0.c.a;
						return $elm$core$Maybe$Just(
							{
								cQ: r.aC.cR,
								cR: $author$project$Ui$Routes$amountFromNorm(v.bI),
								c3: from,
								dK: to
							});
					} else {
						return $elm$core$Maybe$Nothing;
					}
				},
				routes));
	});
var $author$project$Ui$Module$panel = $elm$html$Html$div(
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class('pnl')
		]));
var $author$project$View$EnginePage$sourceChars = $author$project$Ui$Tokens$oneMore(
	$author$project$Ui$Tokens$oneMore($author$project$Ui$Tokens$readoutChars));
var $author$project$Ui$PatchBay$Connect = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Ui$PatchBay$Hand = function (a) {
	return {$: 6, a: a};
};
var $author$project$Ui$PatchBay$MatrixView = 1;
var $author$project$Ui$PatchBay$ShowAs = function (a) {
	return {$: 0, a: a};
};
var $author$project$Ui$PatchBay$ariaBool = function (on) {
	return on ? 'true' : 'false';
};
var $author$project$Ui$PatchBay$Begin = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$PatchBay$Drop = function (a) {
	return {$: 2, a: a};
};
var $author$project$Ui$Control$Attenuverter = 3;
var $author$project$Ui$PatchBay$Unpatch = F2(
	function (a, b) {
		return {$: 5, a: a, b: b};
	});
var $author$project$Ui$Routes$amountText = function (_v0) {
	var a = _v0;
	return (a > 0) ? ('+' + $elm$core$String$fromInt(a)) : $elm$core$String$fromInt(a);
};
var $author$project$Ui$PatchBay$attenuverterChars = $author$project$Ui$Tokens$oneMore($author$project$Ui$Tokens$readoutChars);
var $author$project$Ui$PatchBay$attenuverterWidth = $author$project$Ui$Control$width(
	{cf: $author$project$Ui$PatchBay$attenuverterChars, ba: 78});
var $elm$svg$Svg$Attributes$class = _VirtualDom_attribute('class');
var $author$project$Ui$PatchBay$destName = $author$project$Ui$Routes$destName;
var $elm$svg$Svg$Attributes$height = _VirtualDom_attribute('height');
var $elm$virtual_dom$VirtualDom$mapAttribute = _VirtualDom_mapAttribute;
var $elm$html$Html$Attributes$map = $elm$virtual_dom$VirtualDom$mapAttribute;
var $author$project$Ui$Routes$Adds = 0;
var $author$project$Ui$Routes$Subtracts = 1;
var $author$project$Ui$Routes$sign = function (_v0) {
	var a = _v0;
	return (a < 0) ? 1 : 0;
};
var $author$project$Ui$PatchBay$signClass = function (c) {
	var _v0 = $author$project$Ui$Routes$sign(c.cR);
	if (!_v0) {
		return 'adds';
	} else {
		return 'subtracts';
	}
};
var $author$project$Ui$PatchBay$sourceName = $author$project$Ui$Routes$sourceName;
var $elm$svg$Svg$Attributes$strokeDasharray = _VirtualDom_attribute('stroke-dasharray');
var $elm$svg$Svg$Attributes$width = _VirtualDom_attribute('width');
var $author$project$Ui$PatchBay$attenuverter = function (_v0) {
	var w = _v0.a;
	var _v1 = _v0.b;
	var x = _v1.a;
	var y = _v1.b;
	var ring = (2 * $elm$core$Basics$pi) * 7;
	var c = w.aI;
	var f = $elm$core$Basics$abs(
		$author$project$Ui$Routes$amountValue(c.cR)) / 100;
	return A2(
		$elm$html$Html$div,
		_Utils_ap(
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class(
					'att ' + $author$project$Ui$PatchBay$signClass(c)),
					$author$project$Ui$Control$widthStyle($author$project$Ui$PatchBay$attenuverterWidth),
					A2(
					$elm$html$Html$Attributes$style,
					'left',
					$elm$core$String$fromFloat(x) + '%'),
					A2(
					$elm$html$Html$Attributes$style,
					'top',
					$elm$core$String$fromFloat(y) + 'px'),
					$author$project$Ui$Control$ariaRole('slider'),
					$author$project$Ui$Control$ariaLabel(
					$author$project$Ui$PatchBay$sourceName(c.c3) + (' to ' + $author$project$Ui$PatchBay$destName(c.dK))),
					$author$project$Ui$Control$ariaValueText(
					$author$project$Ui$Routes$amountText(c.cR)),
					$elm$html$Html$Events$onDoubleClick(
					A2($author$project$Ui$PatchBay$Unpatch, c.c3, c.dK))
				]),
			A2(
				$elm$core$List$map,
				$elm$html$Html$Attributes$map($author$project$Ui$PatchBay$Hand),
				A2($author$project$Ui$Control$drag, c.cQ, 3))),
		_List_fromArray(
			[
				A2(
				$elm$svg$Svg$svg,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$width('20'),
						$elm$svg$Svg$Attributes$height('20'),
						$elm$svg$Svg$Attributes$viewBox('0 0 20 20')
					]),
				_List_fromArray(
					[
						A2(
						$elm$svg$Svg$circle,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$class('track'),
								$elm$svg$Svg$Attributes$cx('10'),
								$elm$svg$Svg$Attributes$cy('10'),
								$elm$svg$Svg$Attributes$r('7'),
								$elm$svg$Svg$Attributes$fill('none'),
								$elm$svg$Svg$Attributes$strokeWidth('3')
							]),
						_List_Nil),
						A2(
						$elm$svg$Svg$circle,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$class('amt'),
								$elm$svg$Svg$Attributes$cx('10'),
								$elm$svg$Svg$Attributes$cy('10'),
								$elm$svg$Svg$Attributes$r('7'),
								$elm$svg$Svg$Attributes$fill('none'),
								$elm$svg$Svg$Attributes$strokeWidth('3'),
								$elm$svg$Svg$Attributes$strokeDasharray(
								$elm$core$String$fromFloat(f * ring) + (' ' + $elm$core$String$fromFloat(ring))),
								$elm$svg$Svg$Attributes$transform('rotate(-90 10 10)')
							]),
						_List_Nil)
					])),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('v'),
						A2($elm$html$Html$Attributes$style, 'width', '4ch')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						$author$project$Ui$Routes$amountText(c.cR))
					]))
			]));
};
var $author$project$Ui$PatchBay$curve = function (w) {
	var sag = 18 + ($elm$core$Basics$abs(w.ap - w.ao) * 0.12);
	return {ca: 38, cb: w.ao + sag, cc: 62, cd: w.ap + sag, cO: 0, cP: 100, ao: w.ao, ap: w.ap};
};
var $elm$svg$Svg$g = $elm$svg$Svg$trustedNode('g');
var $elm$svg$Svg$Attributes$strokeOpacity = _VirtualDom_attribute('stroke-opacity');
var $author$project$Ui$PatchBay$cable = function (w) {
	var n = $elm$core$String$fromFloat;
	var c = $author$project$Ui$PatchBay$curve(w);
	var d = 'M' + (n(c.cO) + (' ' + (n(c.ao) + ('C' + (n(c.ca) + (' ' + (n(c.cb) + (' ' + (n(c.cc) + (' ' + (n(c.cd) + (' ' + (n(c.cP) + (' ' + n(c.ap)))))))))))))));
	return A2(
		$elm$svg$Svg$g,
		_List_fromArray(
			[
				$elm$svg$Svg$Attributes$class(
				'cable ' + $author$project$Ui$PatchBay$signClass(w.aI))
			]),
		_List_fromArray(
			[
				A2(
				$elm$svg$Svg$path,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$class('ws'),
						$elm$svg$Svg$Attributes$d(d)
					]),
				_List_Nil),
				A2(
				$elm$svg$Svg$path,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$class('w'),
						$elm$svg$Svg$Attributes$d(d),
						$elm$svg$Svg$Attributes$strokeOpacity(
						n(
							0.45 + ((0.55 * $elm$core$Basics$abs(
								$author$project$Ui$Routes$amountValue(w.aI.cR))) / 100)))
					]),
				_List_Nil)
			]));
};
var $author$project$Ui$Routes$dests = function (_v0) {
	var r = _v0;
	return r.c_;
};
var $author$project$Ui$PatchBay$midpoint = function (w) {
	var u = 1 - w.al;
	var c = $author$project$Ui$PatchBay$curve(w);
	var bez = F4(
		function (p0, p1, p2, p3) {
			return (((((u * u) * u) * p0) + ((((3 * u) * u) * w.al) * p1)) + ((((3 * u) * w.al) * w.al) * p2)) + (((w.al * w.al) * w.al) * p3);
		});
	return _Utils_Tuple2(
		A4(bez, c.cO, c.ca, c.cc, c.cP),
		A4(bez, c.ao, c.cb, c.cd, c.ap));
};
var $elm$html$Html$Events$onMouseUp = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'mouseup',
		$elm$json$Json$Decode$succeed(msg));
};
var $author$project$Ui$PatchBay$pitch = 32;
var $elm$svg$Svg$Attributes$preserveAspectRatio = _VirtualDom_attribute('preserveAspectRatio');
var $author$project$Ui$Routes$sources = function (_v0) {
	var r = _v0;
	return r.cH;
};
var $author$project$Ui$PatchBay$spread = F2(
	function (n, k) {
		return (n < 2) ? 0.5 : (0.3 + ((0.4 * k) / (n - 1)));
	});
var $author$project$Ui$PatchBay$unstack = A2(
	$elm$core$Basics$composeR,
	$elm$core$List$sortBy(
		function (_v0) {
			var _v1 = _v0.b;
			var y = _v1.b;
			return y;
		}),
	A2(
		$elm$core$List$foldl,
		F2(
			function (_v2, placed) {
				var w = _v2.a;
				var _v3 = _v2.b;
				var x = _v3.a;
				var y = _v3.b;
				var y1 = A3(
					$elm$core$List$foldl,
					F2(
						function (_v4, acc) {
							var _v5 = _v4.b;
							var px = _v5.a;
							var py = _v5.b;
							return (($elm$core$Basics$abs(px - x) < 14) && ((acc - py) < 34)) ? (py + 34) : acc;
						}),
					y,
					placed);
				return _Utils_ap(
					placed,
					_List_fromArray(
						[
							_Utils_Tuple2(
							w,
							_Utils_Tuple2(x, y1))
						]));
			}),
		_List_Nil));
var $author$project$Ui$PatchBay$patch = F2(
	function (patching, routes) {
		var srcs = $author$project$Ui$Routes$sources(routes);
		var rowOf = F2(
			function (x, xs) {
				return A2(
					$elm$core$Maybe$map,
					function (_v1) {
						var i = _v1.a;
						return (i * $author$project$Ui$PatchBay$pitch) + 15;
					},
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (_v0) {
								var y = _v0.b;
								return _Utils_eq(y, x);
							},
							A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, xs))));
			});
		var px = function (v) {
			return $elm$core$String$fromFloat(v) + 'px';
		};
		var dsts = $author$project$Ui$Routes$dests(routes);
		var height = $author$project$Ui$PatchBay$pitch * A2(
			$elm$core$Basics$max,
			$elm$core$List$length(srcs),
			$elm$core$List$length(dsts));
		var ordered = A2(
			$elm$core$List$sortBy,
			function (c) {
				return _Utils_Tuple2(
					A2(
						$elm$core$Maybe$withDefault,
						0,
						A2(rowOf, c.dK, dsts)),
					A2(
						$elm$core$Maybe$withDefault,
						0,
						A2(rowOf, c.c3, srcs)));
			},
			$author$project$Ui$Routes$cables(routes));
		var n = $elm$core$List$length(ordered);
		var wires = A2(
			$elm$core$List$filterMap,
			$elm$core$Basics$identity,
			A2(
				$elm$core$List$indexedMap,
				F2(
					function (k, c) {
						return A3(
							$elm$core$Maybe$map2,
							F2(
								function (y1, y2) {
									return {
										aI: c,
										al: A2($author$project$Ui$PatchBay$spread, n, k),
										ao: y1,
										ap: y2
									};
								}),
							A2(rowOf, c.c3, srcs),
							A2(rowOf, c.dK, dsts));
					}),
				ordered));
		var lit = A2(
			$elm$core$List$map,
			A2(
				$elm$core$Basics$composeR,
				function ($) {
					return $.aI;
				},
				function ($) {
					return $.c3;
				}),
			wires);
		var litDst = A2(
			$elm$core$List$map,
			A2(
				$elm$core$Basics$composeR,
				function ($) {
					return $.aI;
				},
				function ($) {
					return $.dK;
				}),
			wires);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('pb')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('jcol srcs')
						]),
					A2(
						$elm$core$List$map,
						function (src) {
							return A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$classList(
										_List_fromArray(
											[
												_Utils_Tuple2('jack', true),
												_Utils_Tuple2('out', true),
												_Utils_Tuple2(
												'on',
												A2($elm$core$List$member, src, lit)),
												_Utils_Tuple2(
												'hot',
												_Utils_eq(
													patching,
													$elm$core$Maybe$Just(src)))
											])),
										A2(
										$elm$html$Html$Events$preventDefaultOn,
										'mousedown',
										$elm$json$Json$Decode$succeed(
											_Utils_Tuple2(
												$author$project$Ui$PatchBay$Begin(src),
												true)))
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$span,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('hole')
											]),
										_List_Nil),
										A2(
										$elm$html$Html$b,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text(
												$author$project$Ui$Routes$sourceName(src))
											]))
									]));
						},
						srcs)),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('wires'),
							A2(
							$elm$html$Html$Attributes$style,
							'height',
							px(height))
						]),
					A2(
						$elm$core$List$cons,
						A2(
							$elm$svg$Svg$svg,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$viewBox(
									'0 0 100 ' + $elm$core$String$fromFloat(height)),
									$elm$svg$Svg$Attributes$preserveAspectRatio('none')
								]),
							A2($elm$core$List$map, $author$project$Ui$PatchBay$cable, wires)),
						A2(
							$elm$core$List$map,
							$author$project$Ui$PatchBay$attenuverter,
							$author$project$Ui$PatchBay$unstack(
								A2(
									$elm$core$List$map,
									function (w) {
										return _Utils_Tuple2(
											w,
											$author$project$Ui$PatchBay$midpoint(w));
									},
									wires))))),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('jcol dsts')
						]),
					A2(
						$elm$core$List$map,
						function (dst) {
							return A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$classList(
										_List_fromArray(
											[
												_Utils_Tuple2('jack', true),
												_Utils_Tuple2('in', true),
												_Utils_Tuple2(
												'on',
												A2($elm$core$List$member, dst, litDst))
											])),
										$elm$html$Html$Events$onMouseUp(
										$author$project$Ui$PatchBay$Drop(dst))
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$b,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text(
												$author$project$Ui$Routes$destName(dst))
											])),
										A2(
										$elm$html$Html$span,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('hole')
											]),
										_List_Nil)
									]));
						},
						dsts))
				]));
	});
var $elm$html$Html$td = _VirtualDom_node('td');
var $author$project$Ui$MatrixGrid$patched = F2(
	function (hand, c) {
		var a = $elm$core$Basics$abs(
			$author$project$Ui$Routes$amountValue(c.cR));
		var _v0 = function () {
			var _v1 = $author$project$Ui$Routes$sign(c.cR);
			if (!_v1) {
				return _Utils_Tuple2('adds', 'var(--mod)');
			} else {
				return _Utils_Tuple2('subtracts', 'var(--modneg)');
			}
		}();
		var cls = _v0.a;
		var token = _v0.b;
		return A2(
			$elm$html$Html$td,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2(cls, true),
								_Utils_Tuple2('strong', a > 60)
							])),
						A2(
						$elm$html$Html$Attributes$style,
						'background',
						'color-mix(in srgb, ' + (token + (' ' + ($elm$core$String$fromFloat(a * 0.6) + '%, var(--pn2))'))))
					]),
				A2(
					$elm$core$List$map,
					$elm$html$Html$Attributes$map(hand),
					A2($author$project$Ui$Control$drag, c.cQ, 3))),
			_List_fromArray(
				[
					$elm$html$Html$text(
					$author$project$Ui$Routes$amountText(c.cR))
				]));
	});
var $author$project$Ui$MatrixGrid$cell = F5(
	function (connect, hand, routes, src, dst) {
		var _v0 = A2(
			$elm$core$List$filter,
			function (c) {
				return _Utils_eq(c.c3, src) && _Utils_eq(c.dK, dst);
			},
			$author$project$Ui$Routes$cables(routes));
		if (_v0.b) {
			var c = _v0.a;
			return A2($author$project$Ui$MatrixGrid$patched, hand, c);
		} else {
			return A2(
				$elm$html$Html$td,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$title(
						'patch ' + ($author$project$Ui$Routes$sourceName(src) + (' → ' + $author$project$Ui$Routes$destName(dst)))),
						$elm$html$Html$Events$onClick(
						A2(connect, src, dst))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('·')
					]));
		}
	});
var $elm$html$Html$table = _VirtualDom_node('table');
var $elm$html$Html$th = _VirtualDom_node('th');
var $elm$html$Html$tr = _VirtualDom_node('tr');
var $author$project$Ui$MatrixGrid$view = F2(
	function (_v0, routes) {
		var connect = _v0.fo;
		var hand = _v0.fN;
		return A2(
			$elm$html$Html$table,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('mx')
				]),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$tr,
					_List_Nil,
					A2(
						$elm$core$List$cons,
						A2(
							$elm$html$Html$th,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('rh')
								]),
							_List_Nil),
						A2(
							$elm$core$List$map,
							function (dst) {
								return A2(
									$elm$html$Html$th,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$title(
											$author$project$Ui$Routes$destName(dst))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$author$project$Ui$Routes$destName(dst))
										]));
							},
							$author$project$Ui$Routes$dests(routes)))),
				A2(
					$elm$core$List$map,
					function (src) {
						return A2(
							$elm$html$Html$tr,
							_List_Nil,
							A2(
								$elm$core$List$cons,
								A2(
									$elm$html$Html$th,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('rh')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$author$project$Ui$Routes$sourceName(src))
										])),
								A2(
									$elm$core$List$map,
									A4($author$project$Ui$MatrixGrid$cell, connect, hand, routes, src),
									$author$project$Ui$Routes$dests(routes))));
					},
					$author$project$Ui$Routes$sources(routes))));
	});
var $author$project$Ui$PatchBay$view = F2(
	function (_v0, routes) {
		var bay = _v0;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('bay')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('bayhead')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('words')
								]),
							A2(
								$elm$core$List$map,
								function (_v1) {
									var v = _v1.a;
									var l = _v1.b;
									return A2(
										$elm$html$Html$button,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$classList(
												_List_fromArray(
													[
														_Utils_Tuple2(
														'on',
														_Utils_eq(v, bay.gE))
													])),
												A2(
												$elm$html$Html$Attributes$attribute,
												'aria-pressed',
												$author$project$Ui$PatchBay$ariaBool(
													_Utils_eq(v, bay.gE))),
												$elm$html$Html$Events$onClick(
												$author$project$Ui$PatchBay$ShowAs(v))
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(l)
											]));
								},
								_List_fromArray(
									[
										_Utils_Tuple2(0, 'PATCH'),
										_Utils_Tuple2(1, 'MATRIX')
									])))
						])),
					function () {
					var _v2 = bay.gE;
					if (!_v2) {
						return A2($author$project$Ui$PatchBay$patch, bay.aR, routes);
					} else {
						return A2(
							$author$project$Ui$MatrixGrid$view,
							{fo: $author$project$Ui$PatchBay$Connect, fN: $author$project$Ui$PatchBay$Hand},
							routes);
					}
				}(),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('baynote')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Drag from an output to an input to patch. Drag a knob up or down for its amount, double-click it to unpatch. Cable colour is the sign: '),
							A2(
							$elm$html$Html$b,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('amber')
								])),
							$elm$html$Html$text(' adds, '),
							A2(
							$elm$html$Html$i,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('blue')
								])),
							$elm$html$Html$text(' subtracts.')
						]))
				]));
	});
var $author$project$View$EnginePage$extra = F2(
	function (ctx, x) {
		switch (x.$) {
			case 2:
				var named = A3(
					$elm$core$List$foldl,
					F2(
						function (r, acc) {
							return A2($elm$core$List$member, r, acc) ? acc : _Utils_ap(
								acc,
								_List_fromArray(
									[r]));
						}),
					_List_Nil,
					A2(
						$elm$core$List$concatMap,
						A2(
							$elm$core$Basics$composeR,
							function ($) {
								return $.ge;
							},
							A2(
								$elm$core$Basics$composeR,
								$elm$core$List$filter(
									$author$project$Schema$panelShown(ctx.u.V)),
								$elm$core$List$concatMap(
									A2(
										$elm$core$Basics$composeR,
										function ($) {
											return $.ac;
										},
										$elm$core$List$map(
											function ($) {
												return $.ek;
											}))))),
						$author$project$Schema$pages(ctx.u.m)));
				return $elm$core$List$isEmpty(named) ? $elm$html$Html$text('') : A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('pnote')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							A2($elm$core$String$join, ' · ', named) + ': MOD MATRIX ROUTES, IN MOD ONCE THE UNIT DESCRIBES THEM')
						]));
			case 0:
				return $author$project$Ui$Module$panel(
					_List_fromArray(
						[
							A2(
							$author$project$Ui$Module$group,
							'',
							_List_fromArray(
								[
									A3(
									$author$project$Ui$Control$cell,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('ro')
										]),
									'SOURCE',
									_List_fromArray(
										[
											A2(
											$author$project$Ui$Control$readout,
											$author$project$View$EnginePage$sourceChars,
											function () {
												var _v1 = ctx.u.dB;
												if (!_v1.$) {
													var t = _v1.a;
													return A2($author$project$Ui$Control$reading, 0, t);
												} else {
													return $author$project$Ui$Control$missing;
												}
											}())
										]))
								]))
						]));
			case 1:
				var t = x.a;
				return A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('pnote')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(t)
						]));
			case 4:
				var pad = x.a;
				return A2(
					$elm$html$Html$map,
					$author$project$View$EnginePage$BayMsg(
						$author$project$View$EnginePage$PadBay(pad)),
					A2(
						$author$project$Ui$PatchBay$view,
						A2(
							$author$project$View$EnginePage$bayOf,
							$author$project$View$EnginePage$PadBay(pad),
							ctx.bf),
						A2($author$project$View$EnginePage$padBay, ctx.u, pad)));
			default:
				return A2(
					$elm$html$Html$div,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$map,
							$author$project$View$EnginePage$BayMsg($author$project$View$EnginePage$PartBay),
							A2(
								$author$project$Ui$PatchBay$view,
								A2($author$project$View$EnginePage$bayOf, $author$project$View$EnginePage$PartBay, ctx.bf),
								$author$project$View$EnginePage$partBay(ctx.u)))
						]));
		}
	});
var $author$project$Layout$Shared$extras = function (_v0) {
	var m = _v0;
	return m.by;
};
var $author$project$Layout$Shared$fill = F2(
	function (items, _v0) {
		var m = _v0;
		return A2(
			$elm$core$List$filter,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$Tuple$second,
				A2($elm$core$Basics$composeR, $elm$core$List$isEmpty, $elm$core$Basics$not)),
			A2(
				$elm$core$List$map,
				function (g) {
					return _Utils_Tuple2(
						g.b1,
						A2(
							$elm$core$List$filterMap,
							function (s) {
								return A2(
									$elm$core$Maybe$map,
									function (i) {
										return _Utils_Tuple2(i, s.ar);
									},
									A2(
										$elm$core$Maybe$andThen,
										function (a) {
											return A2(
												$elm$core$Dict$get,
												$author$project$Addr$key(a),
												items);
										},
										$elm$core$Result$toMaybe(s.cQ)));
							},
							g.cF));
				},
				m.aM));
	});
var $author$project$Layout$Shared$header = function (_v0) {
	var m = _v0;
	return A2($elm$core$List$filterMap, $elm$core$Result$toMaybe, m.cm);
};
var $author$project$Layout$Shared$isWhole = function (_v0) {
	var m = _v0;
	return m.dC === 1;
};
var $author$project$Ui$Module$menus = F2(
	function (ms, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{df: ms});
	});
var $author$project$Layout$Shared$note = function (_v0) {
	var m = _v0;
	return m.$7;
};
var $author$project$Layout$Shared$screen = function (_v0) {
	var m = _v0;
	return m.cC;
};
var $author$project$Layout$Page$padLabel = function (n) {
	return 'PAD' + $elm$core$String$fromInt(
		$author$project$Ui$Pad$number(n));
};
var $author$project$Layout$Page$drawnLabel = function (p) {
	switch (p.$) {
		case 0:
			return 'ALG';
		case 1:
			return 'PIT';
		case 2:
			var o = p.a;
			return 'OP' + $elm$core$String$fromInt(
				$author$project$Addr$operatorNumber(o));
		case 3:
			return 'FLT';
		case 4:
			return 'FX';
		case 5:
			return 'SND';
		case 6:
			var e = p.a;
			return 'E' + $elm$core$String$fromInt(
				$author$project$Addr$envNumber(e));
		case 7:
			var l = p.a;
			return 'L' + $elm$core$String$fromInt(
				$author$project$Addr$lfoNumber(l));
		default:
			var n = p.a;
			var pp = p.b;
			return _Utils_ap(
				$author$project$Layout$Page$padLabel(n),
				function () {
					switch (pp) {
						case 0:
							return '_KIT';
						case 1:
							return '_FLT';
						case 2:
							return '_AMP';
						case 3:
							return '_PENV';
						default:
							return '_FX';
					}
				}());
	}
};
var $author$project$Layout$Page$scopedLabel = function (p) {
	switch (p.$) {
		case 0:
			return 'VA';
		case 1:
			return 'NOISE';
		case 2:
			return 'RES';
		case 3:
			return 'EXC';
		case 4:
			return 'MDL2';
		case 5:
			return 'SRC';
		case 6:
			return 'DECK';
		case 7:
			return 'MCH';
		case 8:
			return 'PIT';
		default:
			var n = p.a;
			var pp = p.b;
			return _Utils_ap(
				$author$project$Layout$Page$padLabel(n),
				function () {
					if (!pp) {
						return '_MCH';
					} else {
						return '_PLFO';
					}
				}());
	}
};
var $author$project$Layout$Page$label = function (p) {
	if (!p.$) {
		var d = p.a;
		return $author$project$Layout$Page$drawnLabel(d);
	} else {
		var s = p.a;
		return $author$project$Layout$Page$scopedLabel(s);
	}
};
var $author$project$Schema$pageNumber = F2(
	function (label, _v0) {
		var s = _v0;
		return A2(
			$elm$core$Maybe$map,
			function ($) {
				return $.f2;
			},
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (pg) {
						return _Utils_eq(
							$author$project$Protocol$pageLabel(pg.ek),
							label);
					},
					s.aj)));
	});
var $author$project$Layout$Page$resolve = function (p) {
	return $author$project$Schema$pageNumber(
		$author$project$Layout$Page$label(p));
};
var $author$project$Ui$Screen$Config = $elm$core$Basics$identity;
var $author$project$Ui$Screen$Drawn = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Screen$OnEngine = function (a) {
	return {$: 0, a: a};
};
var $author$project$Ui$Screen$ScreenArt = {$: 0};
var $author$project$Ui$Screen$drawn = F3(
	function (e, n, s) {
		return {
			W: false,
			aG: $author$project$Ui$Screen$Drawn(
				{X: $elm$core$Maybe$Nothing, aa: $elm$core$Maybe$Nothing, bM: n, T: $author$project$Ui$Screen$ScreenArt, gp: s}),
			L: '',
			o: $author$project$Ui$Screen$OnEngine(e),
			bz: $elm$core$Maybe$Nothing,
			G: _List_Nil,
			aZ: 1
		};
	});
var $author$project$Ui$Screen$fallback = F2(
	function (g, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{
				bz: $elm$core$Maybe$Just(g)
			});
	});
var $author$project$Ui$Screen$focus = F2(
	function (f, _v0) {
		var c = _v0;
		var _v1 = c.aG;
		if (_v1.$ === 1) {
			var d = _v1.a;
			return _Utils_update(
				c,
				{
					aG: $author$project$Ui$Screen$Drawn(
						_Utils_update(
							d,
							{
								X: $elm$core$Maybe$Just(f)
							}))
				});
		} else {
			return c;
		}
	});
var $author$project$Ui$Screen$Glyph = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Screen$gauge = F3(
	function (e, n, f) {
		return {
			W: false,
			aG: $author$project$Ui$Screen$Drawn(
				{
					X: $elm$core$Maybe$Just(f),
					aa: $elm$core$Maybe$Nothing,
					bM: n,
					T: $author$project$Ui$Screen$Glyph(
						{c6: 90, dM: 120}),
					gp: 0
				}),
			L: '',
			o: $author$project$Ui$Screen$OnEngine(e),
			bz: $elm$core$Maybe$Nothing,
			G: _List_Nil,
			aZ: 1
		};
	});
var $author$project$Ui$Screen$onPad = F2(
	function (p, _v0) {
		var c = _v0;
		var _v1 = c.aG;
		if (_v1.$ === 1) {
			var d = _v1.a;
			return _Utils_update(
				c,
				{
					aG: $author$project$Ui$Screen$Drawn(
						_Utils_update(
							d,
							{
								aa: $elm$core$Maybe$Just(p)
							}))
				});
		} else {
			return c;
		}
	});
var $author$project$Layout$Page$pad = function (p) {
	if (!p.$) {
		switch (p.a.$) {
			case 8:
				var _v1 = p.a;
				var n = _v1.a;
				return $elm$core$Maybe$Just(n);
			case 0:
				var _v3 = p.a;
				return $elm$core$Maybe$Nothing;
			case 1:
				var _v4 = p.a;
				return $elm$core$Maybe$Nothing;
			case 2:
				return $elm$core$Maybe$Nothing;
			case 3:
				var _v5 = p.a;
				return $elm$core$Maybe$Nothing;
			case 4:
				var _v6 = p.a;
				return $elm$core$Maybe$Nothing;
			case 5:
				var _v7 = p.a;
				return $elm$core$Maybe$Nothing;
			case 6:
				return $elm$core$Maybe$Nothing;
			default:
				return $elm$core$Maybe$Nothing;
		}
	} else {
		switch (p.a.$) {
			case 9:
				var _v2 = p.a;
				var n = _v2.a;
				return $elm$core$Maybe$Just(n);
			case 0:
				var _v8 = p.a;
				return $elm$core$Maybe$Nothing;
			case 1:
				var _v9 = p.a;
				return $elm$core$Maybe$Nothing;
			case 2:
				var _v10 = p.a;
				return $elm$core$Maybe$Nothing;
			case 3:
				var _v11 = p.a;
				return $elm$core$Maybe$Nothing;
			case 4:
				var _v12 = p.a;
				return $elm$core$Maybe$Nothing;
			case 5:
				var _v13 = p.a;
				return $elm$core$Maybe$Nothing;
			case 6:
				var _v14 = p.a;
				return $elm$core$Maybe$Nothing;
			case 7:
				var _v15 = p.a;
				return $elm$core$Maybe$Nothing;
			default:
				var _v16 = p.a;
				return $elm$core$Maybe$Nothing;
		}
	}
};
var $author$project$Layout$Shared$screenConfig = F3(
	function (e, n, _v0) {
		var s = _v0;
		return A3(
			$elm$core$Basics$apR,
			A2(
				$elm$core$Maybe$map,
				$author$project$Ui$Screen$onPad,
				$author$project$Layout$Page$pad(s.bM)),
			$elm$core$Maybe$withDefault($elm$core$Basics$identity),
			A3(
				$elm$core$Basics$apR,
				A2($elm$core$Maybe$map, $author$project$Ui$Screen$fallback, s.bz),
				$elm$core$Maybe$withDefault($elm$core$Basics$identity),
				function () {
					var _v1 = s.aG;
					if (!_v1.$) {
						var shape = _v1.a;
						var f = _v1.b;
						return A3(
							$elm$core$Basics$apR,
							A2($elm$core$Maybe$map, $author$project$Ui$Screen$focus, f),
							$elm$core$Maybe$withDefault($elm$core$Basics$identity),
							A3($author$project$Ui$Screen$drawn, e, n, shape));
					} else {
						var f = _v1.a;
						return A3($author$project$Ui$Screen$gauge, e, n, f);
					}
				}()));
	});
var $author$project$Layout$Shared$screenPage = function (_v0) {
	var s = _v0;
	return s.bM;
};
var $author$project$Layout$Shared$screenReads = function (_v0) {
	var s = _v0;
	return A2($elm$core$List$filterMap, $elm$core$Result$toMaybe, s.bc);
};
var $author$project$Schema$addresses = function (_v0) {
	var s = _v0;
	return $elm$core$List$reverse(s.a9);
};
var $author$project$View$EnginePage$drawn = F3(
	function (inSchema, at, told) {
		var _v0 = _Utils_Tuple2(
			told.c$,
			A2($author$project$Schema$param, at, inSchema));
		if (!_v0.a.$) {
			if (!_v0.b.$) {
				var dim = _v0.a.a;
				var param = _v0.b.a;
				return A2($author$project$Ui$Control$atNorm, param, dim.bI);
			} else {
				var _v1 = _v0.b;
				return told.aU;
			}
		} else {
			var _v2 = _v0.a;
			return told.aU;
		}
	});
var $author$project$Schema$pageAddresses = F2(
	function (n, _v0) {
		var s = _v0;
		return $elm$core$List$reverse(
			A3(
				$elm$core$List$foldl,
				F2(
					function (a, _v1) {
						var seen = _v1.a;
						var out = _v1.b;
						return A2($elm$core$List$member, a, seen) ? _Utils_Tuple2(seen, out) : _Utils_Tuple2(
							A2($elm$core$List$cons, a, seen),
							A2($elm$core$List$cons, a, out));
					}),
				_Utils_Tuple2(_List_Nil, _List_Nil),
				A2(
					$elm$core$List$concatMap,
					A2(
						$elm$core$Basics$composeR,
						function ($) {
							return $.ge;
						},
						$elm$core$List$concatMap(
							A2(
								$elm$core$Basics$composeR,
								function ($) {
									return $.gf;
								},
								$elm$core$List$map(
									function ($) {
										return $.cQ;
									})))),
					A2(
						$elm$core$List$filter,
						function (pg) {
							return _Utils_eq(pg.f2, n);
						},
						s.aj))).b);
	});
var $author$project$Layout$Page$variantSelector = function (name) {
	var padOf = function (suffix) {
		return (A2($elm$core$String$startsWith, 'PAD', name) && A2($elm$core$String$endsWith, suffix, name)) ? A2(
			$elm$core$Maybe$andThen,
			function (n) {
				return $elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (q) {
							return _Utils_eq(
								$author$project$Ui$Pad$number(q),
								n);
						},
						$author$project$Ui$Pad$all));
			},
			$elm$core$String$toInt(
				A2(
					$elm$core$String$dropRight,
					$elm$core$String$length(suffix),
					A2($elm$core$String$dropLeft, 3, name)))) : $elm$core$Maybe$Nothing;
	};
	var numbered = F2(
		function (prefix, xs) {
			return A2($elm$core$String$startsWith, prefix, name) ? A2(
				$elm$core$Maybe$andThen,
				function (n) {
					return (n >= 1) ? $elm$core$List$head(
						A2($elm$core$List$drop, n - 1, xs)) : $elm$core$Maybe$Nothing;
				},
				$elm$core$String$toInt(
					A2(
						$elm$core$String$dropLeft,
						$elm$core$String$length(prefix),
						name))) : $elm$core$Maybe$Nothing;
		});
	var f = function (b) {
		return A2(
			$elm$core$Basics$composeR,
			$author$project$Addr$named(b),
			$elm$core$Result$toMaybe);
	};
	switch (name) {
		case 'FILTER':
			return A2(f, $author$project$Addr$Filter, 'KIND');
		case 'FX':
			return A2(f, $author$project$Addr$VoiceFx, 'TYPE');
		case 'RESONATOR':
			return A2(f, $author$project$Addr$Modal, 'MODE');
		case 'MACHINE':
			return A2(f, $author$project$Addr$Tape, 'MODEL');
		default:
			return $elm$core$List$head(
				A2(
					$elm$core$List$filterMap,
					$elm$core$Basics$identity,
					_List_fromArray(
						[
							A2(
							$elm$core$Maybe$andThen,
							function (e) {
								return A2(
									f,
									$author$project$Addr$EnvBlock(e),
									'TYPE');
							},
							A2(numbered, 'ENV', $author$project$Addr$envs)),
							A2(
							$elm$core$Maybe$andThen,
							function (l) {
								return A2(
									f,
									$author$project$Addr$LfoBlock(l),
									'TYPE');
							},
							A2(numbered, 'LFO', $author$project$Addr$lfos)),
							A2(
							$elm$core$Maybe$andThen,
							function (o) {
								return A2(
									f,
									$author$project$Addr$Op(o),
									'WAVE');
							},
							A2(numbered, 'OP', $author$project$Addr$operators)),
							A2(
							$elm$core$Maybe$andThen,
							function (p) {
								return A2(
									f,
									A2($author$project$Addr$Pad, p, $author$project$Addr$Voice),
									'MACHINE');
							},
							padOf('_MCH')),
							A2(
							$elm$core$Maybe$andThen,
							function (p) {
								return A2(
									f,
									A2($author$project$Addr$Pad, p, $author$project$Addr$PadFilter),
									'KIND');
							},
							padOf('_FLT'))
						])));
	}
};
var $author$project$View$EnginePage$pageVals = F4(
	function (sch, m, n, reads) {
		var selectors = A2(
			$elm$core$List$filterMap,
			A2(
				$elm$core$Basics$composeR,
				function ($) {
					return $.a6;
				},
				$author$project$Layout$Page$variantSelector),
			A2(
				$elm$core$List$filter,
				function (pn) {
					return !_Utils_eq(pn.e2, $elm$core$Maybe$Nothing);
				},
				A2(
					$elm$core$List$concatMap,
					function ($) {
						return $.ge;
					},
					A2(
						$elm$core$List$filter,
						function (pg) {
							return _Utils_eq(pg.f2, n);
						},
						$author$project$Schema$pages(sch)))));
		var own = A2($author$project$Schema$pageAddresses, n, sch);
		var wanted = $elm$core$Set$fromList(
			A2(
				$elm$core$List$map,
				$author$project$Addr$key,
				_Utils_ap(
					own,
					_Utils_ap(selectors, reads))));
		return A2(
			$elm$core$List$filterMap,
			function (a) {
				return A2(
					$elm$core$Maybe$map,
					function (v) {
						return _Utils_Tuple2(
							a,
							A3($author$project$View$EnginePage$drawn, sch, a, v));
					},
					A2($author$project$Model$shown, a, m));
			},
			A2(
				$elm$core$List$filter,
				function (a) {
					return A2(
						$elm$core$Set$member,
						$author$project$Addr$key(a),
						wanted);
				},
				$author$project$Schema$addresses(sch)));
	});
var $author$project$View$EnginePage$screenVals = function (m) {
	return A2($author$project$View$EnginePage$pageVals, m.m, m);
};
var $author$project$Ui$Screen$values = F2(
	function (vs, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{G: vs});
	});
var $author$project$View$EnginePage$screenSpec = F3(
	function (m, e, sc) {
		return A2(
			$elm$core$Maybe$map,
			function (n) {
				return A2(
					$author$project$Ui$Screen$values,
					A3(
						$author$project$View$EnginePage$screenVals,
						m,
						n,
						$author$project$Layout$Shared$screenReads(sc)),
					A3($author$project$Layout$Shared$screenConfig, e, n, sc));
			},
			A2(
				$author$project$Layout$Page$resolve,
				$author$project$Layout$Shared$screenPage(sc),
				m.m));
	});
var $author$project$Ui$Module$summary = F2(
	function (s, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{dI: s});
	});
var $author$project$View$EnginePage$summaryOf = F2(
	function (ctx, i) {
		return _Utils_Tuple2(
			i.ek,
			$author$project$View$EnginePage$isChoice(i.bN) ? A2(
				$author$project$Ui$Control$choiceText,
				i.bN.bJ,
				A2($author$project$View$EnginePage$chosen, ctx.u, i.bN)) : $author$project$Ui$Control$text(
				A2($author$project$View$EnginePage$reading, ctx.u, i.bN)));
	});
var $author$project$Layout$Shared$title = function (_v0) {
	var m = _v0;
	return m.b1;
};
var $author$project$View$EnginePage$moduleOf = F2(
	function (ctx, md) {
		var screen = A2(
			$elm$core$Maybe$withDefault,
			_List_Nil,
			A2(
				$elm$core$Maybe$map,
				function (sc) {
					return _List_fromArray(
						[
							A2(
							$author$project$Ui$Module$group,
							'',
							_List_fromArray(
								[
									$author$project$Ui$Screen$view(sc)
								]))
						]);
				},
				A2(
					$elm$core$Maybe$andThen,
					A2($author$project$View$EnginePage$screenSpec, ctx.u, ctx.o),
					$author$project$Layout$Shared$screen(md))));
		var headers = A2(
			$elm$core$List$filterMap,
			function (a) {
				return A2(
					$elm$core$Dict$get,
					$author$project$Addr$key(a),
					ctx.aQ);
			},
			$author$project$Layout$Shared$header(md));
		var groups = A2($author$project$Layout$Shared$fill, ctx.aQ, md);
		var nothing = ($elm$core$List$isEmpty(groups) && $elm$core$List$isEmpty(
			$author$project$Layout$Shared$extras(md))) ? _List_fromArray(
			[
				A2(
				$elm$html$Html$p,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('pnote')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('NOTHING TO SET FOR THIS TYPE')
					]))
			]) : _List_Nil;
		return A2(
			$author$project$Ui$Module$body,
			_Utils_ap(
				($elm$core$List$isEmpty(screen) && $elm$core$List$isEmpty(groups)) ? _List_Nil : _List_fromArray(
					[
						$author$project$Ui$Module$panel(
						_Utils_ap(
							screen,
							A2(
								$elm$core$List$map,
								function (_v0) {
									var t = _v0.a;
									var xs = _v0.b;
									return A2(
										$author$project$Ui$Module$group,
										t,
										A2(
											$elm$core$List$map,
											$author$project$View$EnginePage$control(ctx),
											xs));
								},
								groups)))
					]),
				_Utils_ap(
					nothing,
					A2(
						$elm$core$List$map,
						$author$project$View$EnginePage$extra(ctx),
						$author$project$Layout$Shared$extras(md)))),
			($author$project$Layout$Shared$isWhole(md) ? $author$project$Ui$Module$full : $elm$core$Basics$identity)(
				A2(
					$author$project$Ui$Module$summary,
					A2(
						$elm$core$List$map,
						$author$project$View$EnginePage$summaryOf(ctx),
						A2(
							$elm$core$List$take,
							3,
							_Utils_ap(
								headers,
								A2(
									$elm$core$List$concatMap,
									A2(
										$elm$core$Basics$composeR,
										$elm$core$Tuple$second,
										$elm$core$List$map($elm$core$Tuple$first)),
									groups)))),
					A2(
						$author$project$Ui$Module$menus,
						A2(
							$elm$core$List$map,
							function (i) {
								return A3($author$project$View$EnginePage$menuOf, ctx, true, i);
							},
							headers),
						A2(
							$author$project$Ui$Module$note,
							$author$project$Layout$Shared$note(md),
							A2(
								$author$project$Ui$Module$new,
								$author$project$Layout$Shared$chip(md),
								$author$project$Layout$Shared$title(md)))))));
	});
var $author$project$Ui$Screen$Crop = function (a) {
	return {$: 0, a: a};
};
var $author$project$Ui$Screen$new = F2(
	function (e, g) {
		return {
			W: false,
			aG: $author$project$Ui$Screen$Crop(g),
			L: '',
			o: $author$project$Ui$Screen$OnEngine(e),
			bz: $elm$core$Maybe$Nothing,
			G: _List_Nil,
			aZ: 1
		};
	});
var $author$project$Ui$PadStrip$new = F2(
	function (kit, name) {
		return {
			c7: function (p) {
				return A2(
					$author$project$Ui$Screen$new,
					4,
					$author$project$Ui$Screen$PadIcon(p));
			},
			ej: kit,
			a6: name
		};
	});
var $author$project$Layout$Shared$Placed = function (a) {
	return {$: 0, a: a};
};
var $author$project$Layout$Shared$Unplaced = {$: 1};
var $author$project$Layout$Shared$addresses = function (_v0) {
	var m = _v0;
	return _Utils_ap(
		$author$project$Layout$Shared$header(m),
		_Utils_ap(
			A2(
				$elm$core$List$concatMap,
				A2(
					$elm$core$Basics$composeR,
					function ($) {
						return $.cF;
					},
					$elm$core$List$filterMap(
						A2(
							$elm$core$Basics$composeR,
							function ($) {
								return $.cQ;
							},
							$elm$core$Result$toMaybe))),
				m.aM),
			A2(
				$elm$core$List$concatMap,
				function (x) {
					switch (x.$) {
						case 4:
							var p = x.a;
							return A2(
								$elm$core$List$concatMap,
								function (r) {
									return _List_fromArray(
										[r.dB, r.cZ, r.cR]);
								},
								$author$project$Layout$Shared$padRoutes(p));
						case 0:
							return _List_Nil;
						case 1:
							return _List_Nil;
						case 2:
							return _List_Nil;
						default:
							return _List_Nil;
					}
				},
				m.by)));
};
var $author$project$Layout$Shared$place = function (every) {
	var holder = A3(
		$elm$core$List$foldr,
		F2(
			function (m, acc) {
				return A3(
					$elm$core$List$foldl,
					function (a) {
						return A2(
							$elm$core$Dict$insert,
							$author$project$Addr$key(a),
							m);
					},
					acc,
					$author$project$Layout$Shared$addresses(m));
			}),
		$elm$core$Dict$empty,
		every);
	return function (item) {
		var _v0 = A2(
			$elm$core$Dict$get,
			$author$project$Addr$key(item.bN.cQ),
			holder);
		if (!_v0.$) {
			var m = _v0.a;
			return $author$project$Layout$Shared$Placed(m);
		} else {
			return $author$project$Layout$Shared$Unplaced;
		}
	};
};
var $author$project$View$EnginePage$other = F2(
	function (items, every) {
		var placed = $author$project$Layout$Shared$place(every);
		return A2(
			$elm$core$List$filter,
			function (i) {
				var _v0 = placed(i);
				if (!_v0.$) {
					return false;
				} else {
					return true;
				}
			},
			items);
	});
var $author$project$Ui$Chip$Other = 15;
var $author$project$View$EnginePage$otherModule = F2(
	function (ctx, items) {
		return A2(
			$author$project$Ui$Module$body,
			_List_fromArray(
				[
					$author$project$Ui$Module$panel(
					_List_fromArray(
						[
							A2(
							$author$project$Ui$Module$group,
							'',
							A2(
								$elm$core$List$map,
								function (i) {
									return A2(
										$author$project$View$EnginePage$control,
										ctx,
										_Utils_Tuple2(i, 0));
								},
								items))
						]))
				]),
			A2(
				$author$project$Ui$Module$note,
				'DESCRIBED BY THE UNIT, NOT YET PLACED',
				A2($author$project$Ui$Module$new, 15, 'OTHER')));
	});
var $author$project$View$EnginePage$machineOf = function (p) {
	return A2(
		$author$project$Addr$named,
		A2($author$project$Addr$Pad, p, $author$project$Addr$Voice),
		'MACHINE');
};
var $author$project$Ui$Screen$PadIconOf = function (a) {
	return {$: 2, a: a};
};
var $author$project$Ui$Screen$padIcon = F2(
	function (n, p) {
		return {
			W: false,
			aG: $author$project$Ui$Screen$Drawn(
				{
					X: $elm$core$Maybe$Nothing,
					aa: $elm$core$Maybe$Just(p),
					bM: n,
					T: $author$project$Ui$Screen$PadIconOf(p),
					gp: 0
				}),
			L: '',
			o: $author$project$Ui$Screen$OnEngine(4),
			bz: $elm$core$Maybe$Just(
				$author$project$Ui$Screen$PadIcon(p)),
			G: _List_Nil,
			aZ: 1
		};
	});
var $author$project$View$EnginePage$padIcon = F2(
	function (m, p) {
		return A2(
			$elm$core$Maybe$withDefault,
			A2(
				$author$project$Ui$Screen$new,
				4,
				$author$project$Ui$Screen$PadIcon(p)),
			A2(
				$elm$core$Maybe$map,
				function (_v0) {
					var n = _v0.a;
					var machine = _v0.b;
					return A2(
						$author$project$Ui$Screen$values,
						A2(
							$elm$core$Maybe$withDefault,
							_List_Nil,
							A2(
								$elm$core$Maybe$map,
								function (v) {
									return _List_fromArray(
										[
											_Utils_Tuple2(machine, v.aU)
										]);
								},
								A2($author$project$Model$shown, machine, m))),
						A2($author$project$Ui$Screen$padIcon, n, p));
				},
				A3(
					$elm$core$Maybe$map2,
					$elm$core$Tuple$pair,
					A2(
						$author$project$Layout$Page$resolve,
						$author$project$Layout$Page$Scoped(
							A2($author$project$Layout$Page$PadScoped, p, 0)),
						m.m),
					$elm$core$Result$toMaybe(
						$author$project$View$EnginePage$machineOf(p)))));
	});
var $author$project$View$EnginePage$padName = F2(
	function (m, p) {
		return A2(
			$elm$core$Maybe$withDefault,
			'--',
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.aD;
				},
				A2(
					$elm$core$Maybe$andThen,
					function (a) {
						return A2($author$project$Model$shown, a, m);
					},
					$elm$core$Result$toMaybe(
						$author$project$View$EnginePage$machineOf(p)))));
	});
var $author$project$Ui$Page$Elsewhere = 1;
var $author$project$View$EnginePage$GoPart = function (a) {
	return {$: 8, a: a};
};
var $author$project$View$EnginePage$partName = F2(
	function (m, pt) {
		var _v0 = A2(
			$elm$core$Dict$get,
			$author$project$Unit$partNumber(pt),
			m.aA);
		if (!_v0.$) {
			var e = _v0.a;
			return $author$project$Unit$engineName(e);
		} else {
			return A2(
				$elm$core$Maybe$withDefault,
				'PART',
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.a6;
					},
					A2(
						$elm$core$Dict$get,
						$author$project$Unit$partNumber(pt),
						m.bW)));
		}
	});
var $author$project$View$EnginePage$partTabs = F2(
	function (m, s) {
		return A2(
			$elm$core$List$map,
			function (pt) {
				return {
					dY: (_Utils_eq(
						m.ez,
						$elm$core$Maybe$Just(pt)) && (!s.aT)) ? 0 : 1,
					eb: $author$project$View$EnginePage$GoPart(pt),
					eh: 'P' + $elm$core$String$fromInt(
						$author$project$Unit$partNumber(pt)),
					a6: A2($author$project$View$EnginePage$partName, m, pt)
				};
			},
			$author$project$Unit$allParts);
	});
var $author$project$Ui$Page$parts = F2(
	function (ts, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{dq: ts});
	});
var $author$project$Ui$Page$strip = F2(
	function (s, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{
				dH: _List_fromArray(
					[s])
			});
	});
var $author$project$View$EnginePage$MixerScreen = 1;
var $author$project$View$EnginePage$OpenTape = {$: 12};
var $author$project$View$EnginePage$Show = function (a) {
	return {$: 7, a: a};
};
var $author$project$View$EnginePage$unitTabs = F2(
	function (m, s) {
		return _Utils_ap(
			$elm$core$List$isEmpty(
				$author$project$Schema$pages(m.az)) ? _List_Nil : _List_fromArray(
				[
					{
					dY: (s.aT === 1) ? 0 : 1,
					eb: $author$project$View$EnginePage$Show(1),
					eh: 'UNIT',
					a6: 'MIXER'
				}
				]),
			_Utils_ap(
				_Utils_eq(
					m.gD,
					$elm$core$Maybe$Just(0)) ? _List_fromArray(
					[
						{dY: 1, eb: $author$project$View$EnginePage$OpenUpdate, eh: 'FIRMWARE', a6: 'UPDATE'}
					]) : _List_Nil,
				_List_fromArray(
					[
						{dY: 1, eb: $author$project$View$EnginePage$OpenTape, eh: 'TAPE', a6: 'IMPORT'}
					])));
	});
var $author$project$Ui$Page$units = F2(
	function (ts, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{cK: ts});
	});
var $author$project$Ui$PadStrip$PadTab = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$PadStrip$Select = $elm$core$Basics$identity;
var $author$project$Ui$PadStrip$tab = F3(
	function (on, t, attrs) {
		return $elm$html$Html$button(
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2('pst', true),
								_Utils_Tuple2('on', on)
							])),
						A2($elm$html$Html$Attributes$attribute, 'role', 'tab'),
						A2(
						$elm$html$Html$Attributes$attribute,
						'aria-selected',
						on ? 'true' : 'false'),
						$elm$html$Html$Events$onClick(t)
					]),
				attrs));
	});
var $author$project$Ui$PadStrip$view = F2(
	function (_v0, shown) {
		var c = _v0;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('padstrip'),
					A2($elm$html$Html$Attributes$attribute, 'role', 'tablist'),
					A2($elm$html$Html$Attributes$attribute, 'aria-label', 'pads')
				]),
			A2(
				$elm$core$List$cons,
				A4(
					$author$project$Ui$PadStrip$tab,
					_Utils_eq(shown, $author$project$Ui$PadStrip$Kit),
					$author$project$Ui$PadStrip$Kit,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('kit')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$b,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('KIT')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(c.ej)
								]))
						])),
				A2(
					$elm$core$List$map,
					function (p) {
						return A4(
							$author$project$Ui$PadStrip$tab,
							_Utils_eq(
								shown,
								$author$project$Ui$PadStrip$PadTab(p)),
							$author$project$Ui$PadStrip$PadTab(p),
							_List_Nil,
							_List_fromArray(
								[
									$author$project$Ui$Screen$view(
									c.c7(p)),
									A2(
									$elm$html$Html$span,
									_List_Nil,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$b,
											_List_Nil,
											_List_fromArray(
												[
													$elm$html$Html$text(
													$author$project$Ui$Pad$label(p))
												])),
											$elm$html$Html$text(
											c.a6(p))
										]))
								]));
					},
					$author$project$Ui$Pad$all)));
	});
var $author$project$View$EnginePage$engineOwn = F4(
	function (m, s, status, e) {
		var title = _Utils_ap(
			A2(
				$elm$core$Maybe$withDefault,
				'',
				A2(
					$elm$core$Maybe$map,
					function (pt) {
						return 'PART ' + ($elm$core$String$fromInt(
							$author$project$Unit$partNumber(pt)) + ' · ');
					},
					m.ez)),
			$author$project$Unit$engineName(e));
		var lay = A2($author$project$View$EnginePage$layout, e, s.b_);
		var items = A2($author$project$Layout$Shared$active, m.m, m.V);
		var rest = A2($author$project$View$EnginePage$other, items, lay.ci);
		var ctx = {
			o: e,
			aQ: $author$project$Layout$Shared$index(items),
			u: m,
			bf: s
		};
		return A3(
			$author$project$Ui$Page$view,
			$author$project$View$EnginePage$PageMsg,
			s.bM,
			A2(
				$author$project$Ui$Page$modules,
				_Utils_ap(
					$author$project$View$EnginePage$saidModule(m),
					_Utils_ap(
						A2(
							$elm$core$List$map,
							$author$project$View$EnginePage$moduleOf(ctx),
							lay.cE),
						$elm$core$List$isEmpty(rest) ? _List_Nil : _List_fromArray(
							[
								A2($author$project$View$EnginePage$otherModule, ctx, rest)
							]))),
				function () {
					switch (e) {
						case 4:
							return $author$project$Ui$Page$strip(
								A2(
									$elm$html$Html$map,
									$author$project$View$EnginePage$PadMsg,
									A2(
										$author$project$Ui$PadStrip$view,
										A2(
											$author$project$Ui$PadStrip$icons,
											$author$project$View$EnginePage$padIcon(m),
											A2(
												$author$project$Ui$PadStrip$new,
												'DRUM',
												$author$project$View$EnginePage$padName(m))),
										s.b_)));
						case 0:
							return $elm$core$Basics$identity;
						case 2:
							return $elm$core$Basics$identity;
						case 1:
							return $elm$core$Basics$identity;
						default:
							return $elm$core$Basics$identity;
					}
				}()(
					A2(
						$author$project$Ui$Page$link,
						$author$project$Ui$Page$Linked(status),
						A2(
							$author$project$Ui$Page$units,
							A2($author$project$View$EnginePage$unitTabs, m, s),
							A2(
								$author$project$Ui$Page$parts,
								A2($author$project$View$EnginePage$partTabs, m, s),
								A2(
									$author$project$Ui$Page$meta,
									status,
									$author$project$Ui$Page$new(title))))))));
	});
var $author$project$Ui$Page$body = F2(
	function (b, _v0) {
		var c = _v0;
		return _Utils_update(
			c,
			{cS: b});
	});
var $author$project$View$EnginePage$cells = F2(
	function (ctx, as_) {
		return $elm$core$List$filterMap(
			function (a) {
				return A2(
					$elm$core$Maybe$map,
					function (i) {
						return A2(
							$author$project$View$EnginePage$control,
							ctx,
							_Utils_Tuple2(i, as_));
					},
					A2(
						$elm$core$Dict$get,
						$author$project$Addr$key(a),
						ctx.aQ));
			});
	});
var $author$project$Layout$Mixer$blockOf = function (a) {
	return A2(
		$elm$core$Maybe$withDefault,
		$author$project$Addr$key(a),
		$elm$core$List$head(
			A2(
				$elm$core$String$split,
				'.',
				$author$project$Addr$key(a))));
};
var $author$project$Layout$Mixer$gather = F2(
	function (pg, seen) {
		var cells = A3(
			$elm$core$List$foldl,
			F2(
				function (_v2, acc) {
					var a = _v2.a;
					var l = _v2.b;
					return (A2(
						$elm$core$List$member,
						$author$project$Addr$key(a),
						seen.bO) || A2(
						$elm$core$List$any,
						function (_v3) {
							var b = _v3.a;
							return _Utils_eq(b, a);
						},
						acc)) ? acc : _Utils_ap(
						acc,
						_List_fromArray(
							[
								_Utils_Tuple2(a, l)
							]));
				}),
			_List_Nil,
			A2(
				$elm$core$List$concatMap,
				A2(
					$elm$core$Basics$composeR,
					function ($) {
						return $.gf;
					},
					$elm$core$List$map(
						function (p) {
							return _Utils_Tuple2(p.cQ, p.ek);
						})),
				pg.ge));
		if ($elm$core$List$isEmpty(cells)) {
			return seen;
		} else {
			var label = $author$project$Protocol$pageLabel(pg.ek);
			var _v0 = function () {
				var _v1 = $elm$core$List$head(
					A2($elm$core$String$indexes, '_', label));
				if (!_v1.$) {
					var i = _v1.a;
					return _Utils_Tuple3(
						A2($elm$core$String$left, i, label),
						true,
						A2($elm$core$String$dropLeft, i + 1, label));
				} else {
					return _Utils_Tuple3(
						A2(
							$elm$core$Maybe$withDefault,
							label,
							A2(
								$elm$core$Maybe$map,
								A2($elm$core$Basics$composeR, $elm$core$Tuple$first, $author$project$Layout$Mixer$blockOf),
								$elm$core$List$head(cells))),
						false,
						label);
				}
			}();
			var key = _v0.a;
			var strip = _v0.b;
			var sub = _v0.c;
			return {
				aj: _Utils_ap(
					seen.aj,
					_List_fromArray(
						[
							{bt: cells, eg: key, dH: strip, bZ: sub}
						])),
				bO: _Utils_ap(
					seen.bO,
					A2(
						$elm$core$List$map,
						A2($elm$core$Basics$composeR, $elm$core$Tuple$first, $author$project$Addr$key),
						cells))
			};
		}
	});
var $author$project$Layout$Mixer$isLevel = function (l) {
	return (l === 'LEVEL') || (l === 'VOL');
};
var $author$project$Layout$Mixer$partOf = function (k) {
	return A2($elm$core$String$startsWith, 'PART', k) ? $elm$core$String$toInt(
		A2($elm$core$String$dropLeft, 4, k)) : $elm$core$Maybe$Nothing;
};
var $author$project$Layout$Mixer$ArtOn = function (a) {
	return {$: 1, a: a};
};
var $author$project$Ui$Screen$CellF = 5;
var $author$project$Layout$Mixer$GaugeOn = F3(
	function (a, b, c) {
		return {$: 0, a: a, b: b, c: c};
	});
var $author$project$Layout$Mixer$pictures = _List_fromArray(
	[
		_Utils_Tuple2(
		'CHR',
		A3(
			$author$project$Layout$Mixer$GaugeOn,
			'CHR',
			0,
			{c6: 60, dM: 80})),
		_Utils_Tuple2(
		'DLY',
		A3(
			$author$project$Layout$Mixer$GaugeOn,
			'DLY',
			2,
			{c6: 60, dM: 60})),
		_Utils_Tuple2(
		'REV',
		A3(
			$author$project$Layout$Mixer$GaugeOn,
			'REV',
			5,
			{c6: 60, dM: 64})),
		_Utils_Tuple2(
		'MST',
		$author$project$Layout$Mixer$ArtOn('MST'))
	]);
var $author$project$Layout$Mixer$pictureOf = function (pages) {
	return $elm$core$List$head(
		A2(
			$elm$core$List$filterMap,
			function (_v0) {
				var label = _v0.a;
				return A2(
					$elm$core$Maybe$map,
					$elm$core$Tuple$second,
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							A2(
								$elm$core$Basics$composeR,
								$elm$core$Tuple$first,
								$elm$core$Basics$eq(label)),
							$author$project$Layout$Mixer$pictures)));
			},
			pages));
};
var $author$project$Layout$Mixer$shortTitle = function (k) {
	return A2(
		$elm$core$Maybe$withDefault,
		k,
		A2(
			$elm$core$Maybe$map,
			function (n) {
				return 'P' + $elm$core$String$fromInt(n);
			},
			$author$project$Layout$Mixer$partOf(k)));
};
var $author$project$Layout$Mixer$desk = function (sch) {
	var seen = A3(
		$elm$core$List$foldl,
		$author$project$Layout$Mixer$gather,
		{aj: _List_Nil, bO: _List_Nil},
		$author$project$Schema$pages(sch));
	var pagesOf = function (k) {
		return A2(
			$elm$core$List$filter,
			function (p) {
				return _Utils_eq(p.eg, k);
			},
			seen.aj);
	};
	var masterPage = $elm$core$List$head(
		A2(
			$elm$core$List$filter,
			function (p) {
				return (!p.dH) && A2(
					$elm$core$List$any,
					function (_v3) {
						var l = _v3.b;
						return $author$project$Layout$Mixer$isLevel(l);
					},
					p.bt);
			},
			seen.aj));
	var keys = function (keep) {
		return A3(
			$elm$core$List$foldl,
			F2(
				function (p, acc) {
					return (keep(p.dH) && (!A2($elm$core$List$member, p.eg, acc))) ? _Utils_ap(
						acc,
						_List_fromArray(
							[p.eg])) : acc;
				}),
			_List_Nil,
			seen.aj);
	};
	var effects = A2(
		$elm$core$List$map,
		function (k) {
			return {
				eg: k,
				aj: A2(
					$elm$core$List$map,
					function (p) {
						return _Utils_Tuple2(
							p.bZ,
							A2($elm$core$List$map, $elm$core$Tuple$first, p.bt));
					},
					pagesOf(k)),
				eB: $author$project$Layout$Mixer$pictureOf(
					A2(
						$elm$core$List$map,
						function (p) {
							return _Utils_Tuple2(p.bZ, _List_Nil);
						},
						pagesOf(k))),
				b1: _Utils_eq(
					A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.eg;
						},
						masterPage),
					$elm$core$Maybe$Just(k)) ? 'OUT' : k
			};
		},
		keys($elm$core$Basics$not));
	var effectOf = function (label) {
		return A2(
			$elm$core$Maybe$map,
			function ($) {
				return $.eg;
			},
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (e) {
						return _Utils_eq(e.eg, label) || _Utils_eq(e.b1, label);
					},
					effects)));
	};
	var strip = F2(
		function (k, pages) {
			var on = function (sub) {
				return A2(
					$elm$core$List$concatMap,
					$elm$core$Tuple$second,
					A2(
						$elm$core$List$filter,
						function (_v2) {
							var s = _v2.a;
							return _Utils_eq(s, sub);
						},
						pages));
			};
			var main_ = A2(
				$elm$core$List$concatMap,
				$elm$core$Tuple$second,
				A2(
					$elm$core$List$filter,
					function (_v1) {
						var s = _v1.a;
						return (s !== 'EQ') && (s !== 'SND');
					},
					pages));
			var labelled = function (f) {
				return A2(
					$elm$core$Maybe$map,
					$elm$core$Tuple$first,
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							A2($elm$core$Basics$composeR, $elm$core$Tuple$second, f),
							main_)));
			};
			var level = labelled($author$project$Layout$Mixer$isLevel);
			var pan = labelled(
				$elm$core$Basics$eq('PAN'));
			return {
				d3: A2(
					$elm$core$List$map,
					$elm$core$Tuple$first,
					on('EQ')),
				eg: k,
				en: level,
				ey: pan,
				ez: $author$project$Layout$Mixer$partOf(k),
				eN: A2(
					$elm$core$List$filter,
					function (a) {
						return (!_Utils_eq(
							$elm$core$Maybe$Just(a),
							level)) && (!_Utils_eq(
							$elm$core$Maybe$Just(a),
							pan));
					},
					A2($elm$core$List$map, $elm$core$Tuple$first, main_)),
				eS: A2(
					$elm$core$List$map,
					function (_v0) {
						var a = _v0.a;
						var l = _v0.b;
						return {
							cQ: a,
							d1: effectOf(l)
						};
					},
					on('SND')),
				b1: $author$project$Layout$Mixer$shortTitle(k)
			};
		});
	return {
		d2: effects,
		ep: A2(
			$elm$core$Maybe$map,
			function (p) {
				return A2(
					strip,
					'OUT',
					_List_fromArray(
						[
							_Utils_Tuple2(p.bZ, p.bt)
						]));
			},
			masterPage),
		eX: A2(
			$elm$core$List$map,
			function (k) {
				return A2(
					strip,
					k,
					A2(
						$elm$core$List$map,
						function (p) {
							return _Utils_Tuple2(p.bZ, p.bt);
						},
						pagesOf(k)));
			},
			keys($elm$core$Basics$identity))
	};
};
var $author$project$View$EnginePage$MixFx = function (a) {
	return {$: 9, a: a};
};
var $author$project$View$EnginePage$boolText = function (b) {
	return b ? 'true' : 'false';
};
var $author$project$View$EnginePage$fxTab = F3(
	function (picked, i, fx) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('fxtab', true),
							_Utils_Tuple2(
							'on',
							_Utils_eq(
								$elm$core$Maybe$Just(fx),
								picked))
						])),
					A2($elm$html$Html$Attributes$attribute, 'role', 'tab'),
					A2(
					$elm$html$Html$Attributes$attribute,
					'aria-selected',
					$author$project$View$EnginePage$boolText(
						_Utils_eq(
							$elm$core$Maybe$Just(fx),
							picked))),
					$elm$html$Html$Events$onClick(
					$author$project$View$EnginePage$MixFx(fx.eg))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(
					_Utils_ap(
						(!i) ? '' : '→ ',
						fx.b1))
				]));
	});
var $author$project$Ui$Screen$OnMixer = {$: 1};
var $author$project$Ui$Screen$mixerArt = F2(
	function (n, sh) {
		return {
			W: true,
			aG: $author$project$Ui$Screen$Drawn(
				{X: $elm$core$Maybe$Nothing, aa: $elm$core$Maybe$Nothing, bM: n, T: $author$project$Ui$Screen$ScreenArt, gp: sh}),
			L: '',
			o: $author$project$Ui$Screen$OnMixer,
			bz: $elm$core$Maybe$Nothing,
			G: _List_Nil,
			aZ: 1
		};
	});
var $author$project$Ui$Screen$mixerGauge = F3(
	function (pageNo, cell, frame) {
		return {
			W: true,
			aG: $author$project$Ui$Screen$Drawn(
				{
					X: $elm$core$Maybe$Just(cell),
					aa: $elm$core$Maybe$Nothing,
					bM: pageNo,
					T: $author$project$Ui$Screen$Glyph(frame),
					gp: 0
				}),
			L: '',
			o: $author$project$Ui$Screen$OnMixer,
			bz: $elm$core$Maybe$Nothing,
			G: _List_Nil,
			aZ: 4
		};
	});
var $author$project$View$EnginePage$mixerGlyph = F2(
	function (m, s) {
		var effects = $author$project$Layout$Mixer$desk(m.az).d2;
		var picked = function () {
			var _v1 = A2(
				$elm$core$List$filter,
				function (fx) {
					return _Utils_eq(
						$elm$core$Maybe$Just(fx.eg),
						s.bA);
				},
				effects);
			if (_v1.b) {
				var fx = _v1.a;
				return $elm$core$Maybe$Just(fx);
			} else {
				return $elm$core$List$head(effects);
			}
		}();
		var at = F2(
			function (label, make) {
				return A2(
					$elm$core$Maybe$map,
					function (n) {
						return A2(
							$author$project$Ui$Screen$values,
							A4($author$project$View$EnginePage$pageVals, m.az, m, n, _List_Nil),
							make(n));
					},
					A2($author$project$Schema$pageNumber, label, m.az));
			});
		return A2(
			$elm$core$Maybe$andThen,
			function (pic) {
				if (!pic.$) {
					var label = pic.a;
					var f = pic.b;
					var box = pic.c;
					return A2(
						at,
						label,
						function (n) {
							return A3($author$project$Ui$Screen$mixerGauge, n, f, box);
						});
				} else {
					var label = pic.a;
					return A2(
						at,
						label,
						function (n) {
							return A2($author$project$Ui$Screen$mixerArt, n, 1);
						});
				}
			},
			A2(
				$elm$core$Maybe$andThen,
				function ($) {
					return $.eB;
				},
				picked));
	});
var $author$project$View$EnginePage$stripView = F2(
	function (ctx, st) {
		var sound = A2(
			$elm$core$Maybe$andThen,
			function (n) {
				return A2($elm$core$Dict$get, n, ctx.u.bW);
			},
			st.ez);
		var setup = function (xs) {
			return $elm$core$List$isEmpty(xs) ? _List_Nil : _List_fromArray(
				[
					A3(
					$elm$html$Html$node,
					'details',
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('setup')
						]),
					_List_fromArray(
						[
							A3(
							$elm$html$Html$node,
							'summary',
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('SETUP')
								])),
							A2($author$project$Ui$Module$group, '', xs)
						]))
				]);
		};
		var send = function (snd) {
			return A2(
				$elm$core$Maybe$map,
				function (i) {
					return A2(
						$elm$html$Html$div,
						A2(
							$elm$core$List$cons,
							$elm$html$Html$Attributes$class('send'),
							A2(
								$elm$core$Maybe$withDefault,
								_List_Nil,
								A2(
									$elm$core$Maybe$map,
									function (k) {
										return _List_fromArray(
											[
												$elm$html$Html$Events$onClick(
												$author$project$View$EnginePage$MixFx(k))
											]);
									},
									snd.d1))),
						_List_fromArray(
							[
								A2(
								$author$project$View$EnginePage$control,
								ctx,
								_Utils_Tuple2(i, 1))
							]));
				},
				A2(
					$elm$core$Dict$get,
					$author$project$Addr$key(snd.cQ),
					ctx.aQ));
		};
		var section = F2(
			function (title, xs) {
				return $elm$core$List$isEmpty(xs) ? _List_Nil : _List_fromArray(
					[
						A2($author$project$Ui$Module$group, title, xs)
					]);
			});
		return A2(
			$elm$html$Html$section,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('sec', true),
							_Utils_Tuple2('strip', true),
							_Utils_Tuple2(
							'dim',
							(!_Utils_eq(st.ez, $elm$core$Maybe$Nothing)) && _Utils_eq(sound, $elm$core$Maybe$Nothing))
						])),
					A2($elm$html$Html$Attributes$attribute, 'data-strip', st.eg)
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$header,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(st.b1),
									A2(
									$elm$html$Html$small,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text(
											A2(
												$elm$core$Maybe$withDefault,
												'',
												A2(
													$elm$core$Maybe$map,
													function ($) {
														return $.a6;
													},
													sound)))
										]))
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('body')
						]),
					_Utils_ap(
						A2(
							section,
							'EQ',
							A3($author$project$View$EnginePage$cells, ctx, 1, st.d3)),
						_Utils_ap(
							A2(
								section,
								'SENDS',
								A2($elm$core$List$filterMap, send, st.eS)),
							_Utils_ap(
								A2(
									section,
									'',
									A3(
										$author$project$View$EnginePage$cells,
										ctx,
										1,
										A2(
											$elm$core$List$filterMap,
											$elm$core$Basics$identity,
											_List_fromArray(
												[st.ey])))),
								_Utils_ap(
									A2(
										section,
										'',
										A3(
											$author$project$View$EnginePage$cells,
											ctx,
											4,
											A2(
												$elm$core$List$filterMap,
												$elm$core$Basics$identity,
												_List_fromArray(
													[st.en])))),
									setup(
										A3($author$project$View$EnginePage$cells, ctx, 0, st.eN)))))))
				]));
	});
var $author$project$View$EnginePage$mixerPage = F4(
	function (m, s, status, e) {
		var d = $author$project$Layout$Mixer$desk(m.az);
		var picked = function () {
			var _v2 = A2(
				$elm$core$List$filter,
				function (fx) {
					return _Utils_eq(
						$elm$core$Maybe$Just(fx.eg),
						s.bA);
				},
				d.d2);
			if (_v2.b) {
				var fx = _v2.a;
				return $elm$core$Maybe$Just(fx);
			} else {
				return $elm$core$List$head(d.d2);
			}
		}();
		var ctx = {
			o: e,
			aQ: $author$project$Layout$Shared$index(
				A2($author$project$Layout$Shared$active, m.az, m.V)),
			u: m,
			bf: s
		};
		return A3(
			$author$project$Ui$Page$view,
			$author$project$View$EnginePage$PageMsg,
			s.bM,
			A2(
				$author$project$Ui$Page$body,
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('mixer')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('desk')
									]),
								_Utils_ap(
									A2(
										$elm$core$List$map,
										$author$project$View$EnginePage$stripView(ctx),
										d.eX),
									A2(
										$elm$core$Maybe$withDefault,
										_List_Nil,
										A2(
											$elm$core$Maybe$map,
											A2(
												$elm$core$Basics$composeR,
												$author$project$View$EnginePage$stripView(ctx),
												$elm$core$List$singleton),
											d.ep)))),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('fxrow')
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$section,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('sec fxbar')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$header,
												_List_Nil,
												_List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('fxtabs'),
																A2($elm$html$Html$Attributes$attribute, 'role', 'tablist')
															]),
														A2(
															$elm$core$List$indexedMap,
															$author$project$View$EnginePage$fxTab(picked),
															d.d2))
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('body')
													]),
												_List_fromArray(
													[
														$author$project$Ui$Module$panel(
														A2(
															$elm$core$Maybe$withDefault,
															_List_Nil,
															A2(
																$elm$core$Maybe$map,
																function (fx) {
																	return A2(
																		$elm$core$List$indexedMap,
																		F2(
																			function (i, _v0) {
																				var title = _v0.a;
																				var addrs = _v0.b;
																				return A2(
																					$author$project$Ui$Module$group,
																					(!i) ? '' : title,
																					A3($author$project$View$EnginePage$cells, ctx, 0, addrs));
																			}),
																		fx.aj);
																},
																picked)))
													]))
											])),
										A2(
										$elm$html$Html$section,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('sec glyph')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$header,
												_List_Nil,
												_List_fromArray(
													[
														A2(
														$elm$html$Html$h2,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text(
																A2(
																	$elm$core$Maybe$withDefault,
																	'',
																	A2(
																		$elm$core$Maybe$map,
																		function ($) {
																			return $.b1;
																		},
																		picked)))
															]))
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('body')
													]),
												function () {
													var _v1 = A2($author$project$View$EnginePage$mixerGlyph, m, s);
													if (!_v1.$) {
														var sc = _v1.a;
														return _List_fromArray(
															[
																$author$project$Ui$Screen$view(sc)
															]);
													} else {
														return _List_fromArray(
															[
																A2(
																$elm$html$Html$p,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('pnote')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('NO PICTURE OF THIS EFFECT IN THIS SCREEN KIT')
																	]))
															]);
													}
												}())
											]))
									]))
							]))
					]),
				A2(
					$author$project$Ui$Page$modules,
					$author$project$View$EnginePage$saidModule(m),
					A2(
						$author$project$Ui$Page$link,
						$author$project$Ui$Page$Linked(status),
						A2(
							$author$project$Ui$Page$units,
							A2($author$project$View$EnginePage$unitTabs, m, s),
							A2(
								$author$project$Ui$Page$parts,
								A2($author$project$View$EnginePage$partTabs, m, s),
								A2(
									$author$project$Ui$Page$meta,
									status,
									$author$project$Ui$Page$new('MIXER'))))))));
	});
var $author$project$View$EnginePage$enginePage = F4(
	function (m, s, status, e) {
		var _v0 = s.aT;
		if (_v0 === 1) {
			return A4($author$project$View$EnginePage$mixerPage, m, s, status, e);
		} else {
			return A4($author$project$View$EnginePage$engineOwn, m, s, status, e);
		}
	});
var $author$project$View$EnginePage$view = F2(
	function (m, s) {
		var _v0 = _Utils_Tuple3(
			$author$project$Model$notice(m),
			m.aJ,
			m.f_);
		if ((((_v0.a.$ === 1) && (!_v0.b.$)) && (!_v0.c.$)) && (!_v0.c.a)) {
			var _v1 = _v0.a;
			var e = _v0.b.a;
			var _v2 = _v0.c.a;
			return A4(
				$author$project$View$EnginePage$enginePage,
				m,
				s,
				A2(
					$elm$core$Maybe$withDefault,
					'READING THE UNIT',
					$author$project$Model$status(m)),
				e);
		} else {
			return A2($author$project$View$EnginePage$connectPage, m, s);
		}
	});
var $author$project$Main$view = function (app) {
	var _v0 = _Utils_Tuple2(app.ab, app.R);
	switch (_v0.a.$) {
		case 1:
			var updating = _v0.a.a;
			return A4(
				$author$project$Update$View$view,
				A2($elm$core$Basics$composeR, $author$project$View$EnginePage$PageMsg, $author$project$Main$Page),
				$author$project$Main$Updating,
				app.bM.bM,
				updating);
		case 2:
			var taping = _v0.a.a;
			return A4(
				$author$project$Tape$View$view,
				A2($elm$core$Basics$composeR, $author$project$View$EnginePage$PageMsg, $author$project$Main$Page),
				$author$project$Main$Taping,
				app.bM.bM,
				taping);
		default:
			if (_v0.b.$ === 2) {
				var _v1 = _v0.a;
				var offered = _v0.b.a;
				return A2(
					$elm$html$Html$div,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('ui offerbar')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$p,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text(
											'Chimera ' + ($author$project$Main$number(offered.em) + (' is available. You\'re running ' + ($author$project$Main$number(offered.ec) + '. Update now?'))))
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('connect')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('hbtn'),
													$elm$html$Html$Events$onClick($author$project$Main$UpdateNow)
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('UPDATE')
												])),
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('hbtn'),
													$elm$html$Html$Events$onClick($author$project$Main$NotNow)
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('NOT NOW')
												]))
										]))
								])),
							A2(
							$elm$html$Html$map,
							$author$project$Main$Page,
							A2($author$project$View$EnginePage$view, app.U, app.bM))
						]));
			} else {
				var _v2 = _v0.a;
				return A2(
					$elm$html$Html$map,
					$author$project$Main$Page,
					A2($author$project$View$EnginePage$view, app.U, app.bM));
			}
	}
};
var $author$project$Main$main = $elm$browser$Browser$element(
	{fT: $author$project$Main$init, gt: $author$project$Main$subscriptions, gC: $author$project$Main$update, gE: $author$project$Main$view});
_Platform_export({'Main':{'init':$author$project$Main$main($elm$json$Json$Decode$value)(0)}});}(this));