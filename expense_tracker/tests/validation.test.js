const { validateUsername } = require('../validation.js');

describe('validateUsername', () => {
    test.each([
        ['Ab1!x', 'minimum length with all required character types'],
        ['Hello1!', 'typical valid username'],
        ['abc!DEF9ghi', 'required characters in the middle'],
        ['1!A________', 'long username'],
        ['Ünï1!A', 'non-ASCII letters alongside the required types']
    ])('accepts %j (%s)', value => {
        expect(validateUsername(value)).toEqual({ valid: true, errors: [] });
    });

    test.each([
        ['', 'empty'],
        ['A1!', 'too short'],
        ['A1!b', 'one character under minimum'],
        ['abcde1!', 'missing uppercase'],
        ['Abcde!!', 'missing number'],
        ['Abcde12', 'missing special character'],
        ['ABCDE', 'only uppercase letters'],
        ['12345', 'only numbers'],
        ['!!!!!', 'only special characters']
    ])('rejects %j (%s)', value => {
        expect(validateUsername(value).valid).toBe(false);
    });

    test.each([
        ['', ['required', 'uppercase', 'number', 'special']],
        ['A1!', ['minLength']],
        ['abcde1!', ['uppercase']],
        ['Abcde!!', ['number']],
        ['Abcde12', ['special']],
        ['abcde', ['uppercase', 'number', 'special']]
    ])('reports the failed rules for %j', (value, errors) => {
        expect(validateUsername(value).errors).toEqual(errors);
    });

    test.each([[undefined], [null], [12345]])('rejects non-string input %j', value => {
        expect(validateUsername(value).valid).toBe(false);
    });
});
