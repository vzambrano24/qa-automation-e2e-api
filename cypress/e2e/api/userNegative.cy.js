import UserService from '../../services/UserService';
import EvidenceUtils from '../../utils/EvidenceUtils';

describe('API - Validaciones negativas Petstore', () => {

    let username;

    beforeEach(() => {
        username = 'qa_nonexistent_' +
            Date.now() + '_' +
            Cypress._.random(1000, 9999);
    });

    it('API-007 - Consultar usuario inexistente', () => {

        UserService.getUser(username).then(response => {

            EvidenceUtils.saveResponse(
                'API-007-consultar-usuario-inexistente',
                'GET',
                UserService.baseUrl + '/user/' + username,
                null,
                response
            );

            expect(response.status).to.eq(404);

            expect(response.body.message)
                .to.eq('User not found');

        });
    });

    it('API-008 - Eliminar usuario inexistente', () => {

        UserService.deleteUser(username).then(response => {

            EvidenceUtils.saveResponse(
                'API-008-eliminar-usuario-inexistente',
                'DELETE',
                UserService.baseUrl + '/user/' + username,
                null,
                response
            );

            expect(response.status).to.eq(404);

        });
    });
});