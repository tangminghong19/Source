function take(xs, n) {
    return n === 0
        ? null
        : pair(head(xs), take(tail(xs), n - 1));
}

function drop(xs, n) {
    return n === 0
        ? xs
        : drop(tail(xs), n - 1);
}

function list_max(xs) {
    return accumulate((x, y) => math_max(x, y),
                      -Infinity,
                      xs);
}

function list_min(xs) {
    return accumulate((x, y) => math_min(x, y),
                      Infinity,
                      xs);
}

function list_sum(xs) {
    return accumulate((x, y) => x + y,
                      0,
                      xs);
}

function same(xs) {
    const a = head(xs);
    return accumulate((x, y) => (x === a) && y,
                      true,
                      tail(xs));
}

function diff(xs) {
    return is_null(xs)
        ? true
        : is_null(member(head(xs), tail(xs))) && diff(tail(xs));
}