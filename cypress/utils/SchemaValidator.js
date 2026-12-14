import Ajv from 'ajv';

class SchemaValidator {

    constructor() {

        this.ajv = new Ajv({
            allErrors: true,
            strict: true
        });

    }

    validate(schema, responseBody) {

        const validate = this.ajv.compile(schema);

        const isValid = validate(responseBody);

        const errors = this.ajv.errorsText(
            validate.errors
        );

        expect(
            isValid,
            'Validacion del contrato JSON: ' + errors
        ).to.eq(true);

    }
}

export default new SchemaValidator();