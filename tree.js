function max_depth(tree) {
    if (is_empty_tree(tree)) {
        return 0;
    } else {
        return 1 + math_max(max_depth(left_subtree(tree)),
                            max_depth(right_subtree(tree)));
    }
}

function min_depth(tree) {
    if (is_empty_tree(tree)) {
        return 0;
    } else {
        return 1 + math_min(min_depth(left_subtree(tree)),
                            min_depth(right_subtree(tree)));
    }
}

function diameter(tree) {
    if (is_empty_tree(tree)) {
        return 0;
    } else {
        let d_left = diameter(left_subtree(tree));
        let d_right = diameter(right_subtree(tree));
        let d_through_root = max_depth(left_subtree(tree)) +
                             max_depth(right_subtree(tree));
        return math_max(d_left, math_max(d_right, d_through_root));
    }
}