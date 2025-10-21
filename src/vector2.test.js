const Vector2 = require('./vector2');

test('Soma de vetores 2D', () => {
    const position = new Vector2();
    const velocity = new Vector2(1, 1);
    position.add(velocity);

    expect(position).toMatchObject(velocity);
});

test('Subtração de vetores 2D', () => {
    const position = new Vector2();
    const velocity = new Vector2(1, 1);
    position.sub(velocity);

    expect(position).toMatchObject(velocity.inverse);
});

test('Multiplicação de vetores 2D', () => {
    const position = new Vector2();
    const velocity = new Vector2(1, 1);
    position.mult(velocity);

    expect(position).toMatchObject(new Vector2());
});

test('Multiplicação de vetor 2D por escalar', () => {
    const position = new Vector2(10, 10);
    position.mult(2);

    expect(position).toMatchObject(new Vector2(20, 20));
});

test('Divisão de vetores 2D', () => {
    const position = new Vector2(10, 10);
    const velocity = new Vector2(5, 5);
    position.div(velocity);

    expect(position).toMatchObject(new Vector2(2, 2));
});

test('Divisão de vetor 2D por escalar', () => {
    const position = new Vector2(10, 10);
    position.div(5);

    expect(position).toMatchObject(new Vector2(2, 2));
});