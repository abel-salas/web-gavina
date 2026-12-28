// Schemas de Sanity para Restaurant Banys La Gavina
import { menuItem } from './menuItem'
import { homeContent } from './homeContent'
import { menuContent } from './menuContent'
import { contactContent } from './contactContent'
import { celebrationsContent } from './celebrationsContent'
import { celebrationsGlobalConfig } from './celebrationsGlobalConfig'
import { reservasContent } from './reservasContent'
import { hoursContent } from './hoursContent'
import { hoursContentFusta } from './hoursContentFusta'
import { imageSlider } from './imageSlider'
import { menuItemFusta } from './menuItemFusta'

export const schemaTypes = [
  // Schemas organizados por página
  homeContent,
  menuContent,
  contactContent,
  celebrationsContent,
  reservasContent,

  // Componentes globales
  celebrationsGlobalConfig,
  hoursContent,
  hoursContentFusta,
  imageSlider,

  // Contenido del menú (actualizado con imágenes)
  menuItem,
  menuItemFusta,
]