import { useAppSelector } from '@/src/state/redux-hooks/reduxHooks'
import { selectModal } from '@/src/state/shared/modal'
import ModalConfiguration from '@/src/components/modal/partials/ModalConfiguration'
import ConfirmModal from '@/src/components/modal/ConfirmModal'
import CompanyModal from '@/src/components/modal/CompanyModal'
import InviteModal from '@/src/components/modal/InviteModal'
import UserModal from '@/src/components/modal/UserModal'
import FeatureModal from '@/src/components/modal/FeatureModal'
import AddCompanyModal from '@/src/components/modal/AddCompanyModal'
import WarehouseModal from '@/src/components/modal/warehouses/WarehouseModal'
import ProductModal from '@/src/components/modal/products/ProductModal'
import CategoryModal from '@/src/components/modal/categories/CategoryModal'
import VariantModal from '@/src/components/modal/variants/VariantModal'
import PackagingReturnModal from '@/src/components/modal/packaging/PackagingReturnModal'
import PurchaseImportModal from '@/src/components/modal/purchase-import/PurchaseImportModal'
import PurchaseUploadModal from '@/src/components/modal/purchase-import/PurchaseUploadModal'
import { ModalEnums } from '@/src/enum'

const MODALS: Record<ModalEnums, () => JSX.Element | null> = {
  [ModalEnums.COMPANY]: CompanyModal,
  [ModalEnums.INVITE]: InviteModal,
  [ModalEnums.USER]: UserModal,
  [ModalEnums.FEATURE]: FeatureModal,
  [ModalEnums.ADD_COMPANY]: AddCompanyModal,
  [ModalEnums.WAREHOUSE]: WarehouseModal,
  [ModalEnums.PRODUCT]: ProductModal,
  [ModalEnums.CATEGORY]: CategoryModal,
  [ModalEnums.VARIANT]: VariantModal,
  [ModalEnums.PACKAGING_RETURN]: PackagingReturnModal,
  [ModalEnums.PURCHASE_IMPORT]: PurchaseImportModal,
  [ModalEnums.PURCHASE_UPLOAD]: PurchaseUploadModal,
  [ModalEnums.CONFIRM]: ConfirmModal,
}

const MainModal = () => {
  const { modal } = useAppSelector(selectModal)

  if (!modal) return null

  const Content = MODALS[modal]

  return (
    <ModalConfiguration>
      <Content />
    </ModalConfiguration>
  )
}

export default MainModal
