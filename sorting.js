function list_selection_sort(xs) {
    if (is_null(xs)) {
        return null;
    } else {
        const min = list_min(xs);
        return pair(min, list_selection_sort(remove(min, xs)));
    }
}

function list_insertion_sort(xs) {
    function insert(x, xs) {
        if (is_null(xs)) {
            return list(x);
        } else {
            if (x <= head(xs)) {
                return pair(x, xs);
            } else {
                return pair(head(xs), insert(x, tail(xs)));
            }
        }
    }

    if (is_null(xs)) {
        return null;
    } else {
        return insert(head(xs), list_insertion_sort(tail(xs)));
    }
}

function list_merge_sort(xs) {
    function merge(xs, ys) {
        if (is_null(xs)) {
            return ys;
        } else if (is_null(ys)) {
            return xs;
        } else {
            const x = head(xs);
            const y = head(ys);
            if (x <= y) {
                return pair(x, merge(tail(xs), ys));
            } else {
                return pair(y, merge(xs, tail(ys)));
            }
        }
    }

    if (is_null(xs)) {
        return null;
    } else {
        const mid = math_floor(length(xs) / 2);
        return merge(list_merge_sort(take(xs, mid)),
                     list_merge_sort(drop(xs, mid)));
    }
}

function list_quicksort(xs) {
    if (is_null(xs)) {
        return null;
    } else {
        
    }
} 