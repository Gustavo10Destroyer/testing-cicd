class Vector2 {
    /**
     * @param { number } x - The X coordinate
     * @param { number } y - The Y coordinate
     */
    constructor(x=0, y=0) {
        this.x = x;
        this.y = y;
    }

    /**
     * @param { Vector2 } other
     * @returns { Vector2 }
     */
    add(other) {
        this.x += other.x;
        this.y += other.y;
        return this;
    }

    /**
     * @param { Vector2 } other
     * @returns { Vector2 }
     */
    sub(other) {
        this.x -= other.x;
        this.y -= other.y;
        return this;
    }

    /**
     * @param { Vector2 | number } other
     * @returns { Vector2 }
     */
    div(other) {
        if(other instanceof Vector2) {
            this.x /= other.x;
            this.y /= other.y;
            return this;
        }

        this.x /= other;
        this.y /= other;
        return this;
    }

    /**
     * @param { Vector2 | number } other
     * @returns { Vector2 }
     */
    mult(other) {
        if(other instanceof Vector2) {
            this.x *= other.x;
            this.y *= other.y;
            return this;
        }

        this.x *= other;
        this.y *= other;
        return this;
    }

    clone() {
        return new Vector2(this.x, this.y);
    }

    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    normalize() {
        const length = this.length();
        if(length === 0) return this;
        return this.div(length);
    }

    /**
     * @returns { Vector2 }
    */
    get unit() {
       return this.clone().normalize();
    }

    /**
     * @returns { Vector2 }
    */
    get inverse() {
        return new Vector2(-this.x, -this.y);
    }
}

module.exports = Vector2;