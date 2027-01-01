from app.services.answer_evaluation import answers_match, extract_required_denominator


def test_denominator_questions_do_not_impose_fraction_format():
    for fraction, expected in [("3/4", "4"), ("12/17", "17"), ("3 / 4", "4")]:
        question = f"What is the denominator of {fraction}?"
        assert extract_required_denominator(question) is None
        assert answers_match(expected, expected, question_text=question)
        assert not answers_match("99", expected, question_text=question)


def test_explicit_denominator_instructions_remain_enforced():
    for question in [
        "Write 1/3 with denominator 12.",
        "Write 1/3 with a denominator of 12.",
        "Write 1/3 with DENOMINATOR 12.",
    ]:
        assert extract_required_denominator(question) == 12
        assert answers_match("4/12", "1/3", question_text=question)
        assert not answers_match("1/3", "1/3", question_text=question)
        assert not answers_match("8/24", "1/3", question_text=question)


def test_numeric_comparison_does_not_join_separated_digits():
    for answer, expected in [
        ("1 2", "12"),
        ("1 / 2 0", "1/20"),
        ("0 .5", "0.5"),
    ]:
        assert not answers_match(answer, expected)


def test_numeric_comparison_allows_spacing_around_fraction_separator():
    for answer in [" 2 / 4 ", "2/ 4", "2 /4", "2\t/\t4"]:
        assert answers_match(answer, "1/2")
    assert answers_match(" 0.5 ", "1/2")
    assert answers_match("1.2", "6/5")
