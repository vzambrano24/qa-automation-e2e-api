import UserService from '../../services/UserService';
import EvidenceUtils from '../../utils/EvidenceUtils';
import SchemaValidator from '../../utils/SchemaValidator';
import userSchema from '../../schemas/userSchema.json';

describe('API - Validacion de contratos JSON Petstore', () => {

    let user;
    let userCreated = false;

    beforeEach(() => {

        userCreated = false;

        cy.fixture('userData').then(data => {

            const uniqueId = Date.now();
            const username = 'qa_contract_' + uniqueId;

            user = {
                ...data.user,
                id: uniqueId,
                username: username,
                email: username + '@example.com'
            };

        });

    });

    it('API-009 - Validar contrato JSON del usuario', () => {

        UserService.createUser(user).then(response => {

            userCreated = response.status === 200;

            expect(response.status).to.eq(200);

        });

        UserService.getUser(user.username).then(response => {

            EvidenceUtils.saveResponse(
                'API-009-validacion-contrato',
                'GET',
                UserService.baseUrl + '/user/' + user.username,
                null,
                response
            );

            expect(response.status).to.eq(200);

            expect(response.headers['content-type'])
                .to.include('application/json');

            SchemaValidator.validate(
                userSchema,
                response.body
            );

            expect(response.body.id).to.eq(user.id);

            expect(response.body.username)
                .to.eq(user.username);

            expect(response.body.email)
                .to.eq(user.email);

        });

    });

    afterEach(() => {

        if (userCreated && user) {

            UserService.deleteUser(user.username)
                .then(response => {

                    expect(response.status)
                        .to.be.oneOf([200, 404]);

                });

        }

    });

});