const users = () => 'admin/users'
const user = (id: number) => `admin/users/${id}`
const restoreUser = (id: number) => `admin/users/${id}/restore`
const features = () => 'admin/features'
const feature = (id: number) => `admin/features/${id}`
const companyFeatures = (companyId: number) => `admin/features/companies/${companyId}`
const companyFeature = (companyId: number, featureId: number) => `admin/features/companies/${companyId}/${featureId}`
const featureCompanies = (id: number) => `admin/features/${id}/companies`
const featureRequests = () => 'admin/features/requests'
const invitations = () => 'invitations'

const AdminApis = { users, user, restoreUser, features, feature, companyFeatures, companyFeature, invitations, featureCompanies, featureRequests }

export default AdminApis
