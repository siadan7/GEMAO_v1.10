# GEMAO · Edición local de un solo archivo (sin nube)

**Todo el programa cabe en un único `index.html`** que puedes abrir con doble clic en el PC o copiar al móvil. **Sin Dropbox, sin cuentas, sin CDNs y sin conexión a internet.**

> **Nota sobre la versión:** esta edición sustituye al antiguo archivo único **v1.10**, manteniendo la comodidad de «un solo HTML», pero incorpora el **motor v1.11.3** (traslado de fin de semana al lunes, copias `.zip` por streaming **sin límite de 80 MB**, restauración atómica verificada y QR offline) y deja la interfaz **únicamente en español** para reducir peso.

---

## Mantenimientos Hoy: hoja compacta y cierre guiado

1. En **Calendario**, abre el día deseado y pulsa **Mantenimientos Hoy**. También puedes abrirlo desde **Mantenimiento programado**.
2. Filtra por fecha, periodicidad, máquina o responsable. En **Trabajar y cerrar partes**, abre la actuación: el parte recoge la máquina, el trabajo previsto y el responsable del plan.
3. Revisa fecha, trabajo y consumo real. Si utilizas **Usar cantidades previstas como consumo real**, comprueba los valores y confirma expresamente el consumo: no se convierten unidades automáticamente y se avisa si no coinciden o falta stock.
4. Marca **Finalizado**, confirma el trabajo y guarda. Después revisa y guarda la pantalla de realización: solo entonces se completa esa ocurrencia y se calcula la siguiente. Guardar un parte pendiente o cancelar la realización no completa el plan.
5. Abre **Vista previa A4** y pulsa **Imprimir / PDF**; el navegador permite guardar como PDF. Puedes imprimir solo pendientes, incluir notas o descargar una hoja HTML autónoma. La cantidad de páginas depende del contenido y de los filtros.

**Antes de sustituir una versión instalada**, guarda una copia portátil ZIP y una copia TXT de tus datos. En la edición local, conserva también tus adjuntos: cambiar de navegador, ubicación o dirección puede dar acceso a un almacenamiento local diferente. Comprueba la copia antes de actualizar.

---

## 1. ¿Qué edición elegir?

| Característica | **Esta edición: un solo archivo local** | **Edición v1.11.3 + Dropbox** |
|---|---|---|
| Carpeta | `GEMAO_un_archivo_local/` | `GEMAO_actualizacion_dropbox/` |
| Archivos necesarios | **Solo `index.html`** | `index.html`, `js/`, `css/`, `sw.js` publicados en HTTPS |
| Abrir con doble clic (`file://`) | **Sí, funciona offline desde el primer momento** | No recomendado (Dropbox OAuth exige la Redirect URI HTTPS) |
| Sincronización | **Ninguna automática**: tú mueves el TXT / `.zip` | **Automática** con Dropbox (TXT + documentos bajo demanda) |
| Uso con Google Drive / OneDrive | Manual: **Guardar copia en…** en PC o **Compartir / Guardar en…** en Android | No usa Drive/OneDrive; sincroniza con Dropbox |
| Adjuntos en otro equipo | Se llevan con **Copia portátil con adjuntos (`.zip`)** | Se descargan solos de Dropbox al abrirlos |
| Idioma de interfaz | **Solo español** | Español · Català · English |
| Códigos QR | **Generador QR integrado** (sin red ni CDN) | Compatible con publicación web |

---

## 2. Contenido de la carpeta

```text
GEMAO_un_archivo_local/
├── index.html               ← EL PROGRAMA COMPLETO. Es lo único que debes copiar.
├── sw.js                    Opcional: caché offline/PWA si lo sirves por HTTP/HTTPS
│                            (caché gemao-local-singlefile-1.11.5-hoy)
├── LEEME_EDICION_LOCAL.txt  Guía práctica en texto plano
└── README.md                Este documento
```

Dentro de `index.html` van integrados:
- CSS completo (claro/oscuro, móvil e impresión).
- Motor JavaScript **v1.11.3** + escritor/lector `.zip` STORE y ZIP64 + CRC32/SHA-256 nativos.
- `inicio.js` original **verbatim** (tema inicial y aviso de arranque).
- Generador QR offline (*QR Code Generator* de Kazuhiko Arase, licencia MIT incluida en el código) renderizado a PNG 2× con margen silencioso de 4 módulos.
- Iconos SVG y manifest PWA dinámico con icono `data:`.

---

## 3. Cómo abrirla y primer arranque

### Opción A · Archivo local (sin servidor)
1. Copia `index.html` donde quieras (PC, pendrive, carpeta local) y ábrelo con **Chrome o Edge**.
2. Funciona sin internet. En PC con Chrome/Edge puedes además vincular el TXT del disco y guardar copias eligiendo carpeta (File System Access API).

### Opción B · Publicada en HTTP/HTTPS o red local (PWA instalable)
1. Sube `index.html` **y `sw.js`** a la misma carpeta.
2. Al servirla por HTTP/HTTPS se registra el service worker (red primero, respaldo offline) y podrás usar **Instalar aplicación** en PC o Android.

### Cargar tus datos actuales la primera vez
Los datos **no** viajan dentro de `index.html`: cada navegador guarda su propia base local.
- **En PC (Chrome/Edge):** entra en **Base de datos TXT → Vincular TXT del PC**, elige tu `GEMAO_mantenimiento.txt`, revisa el resumen y confirma **Reemplazar todo** (o **Combinar**).
- **En Android o cualquier navegador:** **Base de datos TXT → Restaurar o combinar copia** y elige tu `GEMAO_mantenimiento.txt` — o la **copia completa `.zip`** si también quieres importar todos los manuales, fotos y gráficas adjuntas.

---

## 4. Botones de «Base de datos TXT»: cuándo usar cada uno

Se han eliminado los botones sueltos de TXT de otros menús y la copia al portapapeles. En Partes de trabajo, las exportaciones parciales son **CSV (Excel)** e **Importar tabla** (no sustituyen a la copia completa).

### 1 · Dónde se guarda automáticamente
| Acción / estado | Dispositivo | Qué hace |
|---|---|---|
| **Este dispositivo (autoguardado activo)** | Todos | Cada cambio se guarda al instante en el navegador (`localStorage` + IndexedDB para adjuntos). GEMAO no sube nada a internet. |
| **Vincular TXT del PC** | PC · Chrome / Edge | Escribe cada cambio también en el `.txt` elegido del disco. Si está dentro de tu carpeta de OneDrive o Google Drive, **esa aplicación** lo sube; GEMAO no se conecta a la nube. |
| **Guardar en el TXT** / **Desvincular TXT del PC** | PC con TXT vinculado | Fuerza la escritura inmediata / corta el vínculo sin borrar el archivo del disco. |

### 2 · Copias puntuales y restauración (no cambian tu conexión)
| Botón | Dispositivo | Qué hace |
|---|---|---|
| **Guardar copia TXT en…** | PC · Chrome / Edge | Abre «Guardar como» (`showSaveFilePicker`, llamado dentro del clic) y guarda `GEMAO_mantenimiento_AAAA-MM-DD.txt` donde elijas (disco, USB, OneDrive, Drive). |
| **Compartir / Guardar en…** | Android / navegador con Web Share | Abre la hoja nativa del móvil para enviar el TXT a **Drive, OneDrive, Archivos, correo o Bluetooth**. Se invoca sin `await` previos para conservar el gesto del usuario. |
| **Descargar copia TXT** | Todos | Descarga el TXT en la carpeta **Descargas**. Si el móvil/navegador no admite compartir archivos, este botón pasa a ser la acción principal. |
| **Copia portátil con adjuntos (`.zip`)** | Todos | TXT + **todos los adjuntos accesibles** (manuales, planos, fotos y gráficas de frío) en un `.zip` estándar con manifiesto CRC32 + SHA-256, **sin límite de 80 MB**. |
| **Restaurar o combinar copia** | Todos | Abre un **TXT**, una copia **`.zip`** (selecciona **todas las partes juntas** si es multiparte) o un **`.json`** antiguo. Revisa antes de aplicar. |

#### Detalles de la copia `.zip` y la restauración segura
- **PC (Chrome/Edge):** se escribe **directo a disco por streaming** en bloques pequeños (sin Base64 ni buffer único en memoria).
- **Android / navegador:** comprueba el espacio libre estimado y, si supera ~350 MB, prepara **varias partes `.zip`** con botón **Descargar parte N** y, tras generarla, **Compartir parte N en Drive / OneDrive…**. Las partes se desbloquean en orden (1, 2, 3…) y se libera el `File` de la parte anterior para no agotar memoria.
- **Antes de restaurar:** si tenías una carpeta documental del PC autorizada, guarda tu TXT actual en `GEMAO_documentos/Backup/Antes_restaurar_*.txt`. También tienes el botón **Descargar TXT actual** en la propia ventana de revisión.
- **Verificación atómica en dos fases:** los adjuntos se extraen por bloques a un área temporal de IndexedDB (`__gemao_stage__`) verificando CRC32/SHA-256. Solo si el 100 % es válido se aplica todo en una transacción atómica. Si falta una parte, mezclas copias o un byte está dañado, **tus datos actuales quedan intactos** y se limpian los temporales. Al terminar se desvinculan TXT y carpeta del PC hasta que los autorices de nuevo.
- **Copia diaria en carpeta del PC:** si conectas una carpeta en **Documentación**, cada día guarda `GEMAO_documentos/Backup/GEMAO_mantenimiento_AAAA-MM-DD.txt`.

> **Qué viaja en el TXT:** todos los datos, históricos y las **firmas** (trazos vectoriales), más el **índice** de documentos. **No** incluye los binarios (PDFs, fotos, Word, gráficas): para trasladarlos usa la copia `.zip` o la carpeta del PC.

---

## 5. Flujo recomendado PC ↔ Android con Drive / OneDrive

Cuando el **PC es el equipo principal**:
1. **PC:** guarda `GEMAO_mantenimiento.txt` dentro de tu carpeta local de OneDrive o Google Drive y **vincúlalo** en GEMAO. OneDrive/Drive se encargan de subirlo.
2. **Móvil:** desde la app de Drive/OneDrive descarga ese TXT (y la copia `.zip` la primera vez o cuando haya adjuntos nuevos). En GEMAO del móvil: **Base de datos TXT → Restaurar o combinar copia**.
3. **Móvil al terminar:** **Compartir / Guardar en… → Drive o OneDrive** (si añadiste fotos o PDFs nuevos, genera también la **Copia portátil con adjuntos `.zip`** y compártela).
4. **De vuelta al PC:** antes de seguir editando, carga en el PC la versión que trajiste del móvil (**Restaurar o combinar copia**) o actualiza el TXT vinculado con ella.

**Precauciones importantes:**
- Trabaja en **un dispositivo cada vez**: GEMAO no fusiona ediciones simultáneas hechas a la vez en PC y móvil sobre copias distintas.
- **No borres los datos de navegación** sin tener una copia TXT/`.zip` fuera: borrar los datos del sitio elimina también los adjuntos guardados en IndexedDB.
- **Cambiar de navegador, ruta o dirección** (`file://` ↔ `http://` ↔ otro dominio/carpeta) crea un almacenamiento independiente que se verá vacío hasta que restaures tu TXT/`.zip` allí.
- **No reabras y guardes el mismo TXT con versiones antiguas de GEMAO** que no conozcan agua, compras, empresas o mantenimiento programado: podrían descartar esas secciones.

---

## 6. Funciones del motor incluidas

- **Partes de trabajo** con repuestos, checklist, costes y **doble firma vectorial** dentro del TXT.
- **Maquinaria** con planes por horas/días, horómetro y **QR offline imprimible** (configura *Enlace base para los QR* en Perfil si vas a escanearlo desde otro dispositivo físico).
- **Mantenimiento programado** con periodicidades naturales (bimestral = 2 meses), pausas, registros/rectificaciones e informe autónomo HTML/PDF. **Sábados y domingos se trasladan al lunes siguiente** (festivos no se ajustan).
- **Calendario e Indicadores** (MTBF, MTTR, disponibilidad).
- **Inventario y Entradas de compras** con auditoría sin doble suma de stock al restaurar.
- **Proveedores / empresas compartidas y Operarios** internos y externos.
- **Control del agua (RD 3/2023)** documental con historial de rectificaciones e incidencias.
- **Cámaras y neveras** con lecturas, gráficas y copia específica del módulo de frío.
- **Importación externa CSV/Excel** con vista previa todo-o-nada. Aunque la interfaz es **solo en español**, el asistente **sigue admitiendo archivos de origen con cabeceras, fechas o tipos en español, catalán o inglés** por compatibilidad de datos.

---

## 7. Solución rápida de problemas

| Síntoma | Causa habitual | Solución |
|---|---|---|
| La app se ve vacía al abrirla en otro PC/móvil/ruta | Cada origen/navegador tiene su propio almacenamiento | Restaura tu TXT o `.zip` desde **Base de datos TXT** |
| En Android no puedo «vincular» ni sobrescribir el TXT | Android no expone File System Access API de escritura directa a disco | Usa **Compartir / Guardar en…** o **Descargar copia TXT**, y **Restaurar o combinar copia** para cargar |
| No aparece «Compartir / Guardar en…» | El navegador/WebView no soporta Web Share de archivos | Usa **Descargar copia TXT** (queda como botón principal) |
| Al restaurar avisa «Falta(n) la(s) parte(s)…» | Seleccionaste solo una parte de una copia multiparte | En el selector de archivos elige **todas las partes de la misma copia a la vez** |
| «Integridad NO válida» al restaurar `.zip` | Archivo dañado o modificado en la descarga | Tus datos no se han tocado; vuelve a descargar/copiar esa parte |
| «Archivo no disponible» al abrir un adjunto | El TXT tiene la ficha, pero el binario no está en este navegador | Conecta la carpeta del PC en Documentación o restaura la copia `.zip` que lo incluye |

---

## 8. Verificación realizada

Suite automatizada [`../e2e_tests/test_local_singlefile.js`](../e2e_tests/test_local_singlefile.js) ejecutada sobre este `index.html` real en Chromium de escritorio y emulación **Pixel 7**, con **0 peticiones a internet externas y 0 errores JavaScript**:

- **Auditoría estática:** sin `<script src>`, sin hojas CSS externas, sin CDNs, sin código de Dropbox y sin diccionarios/selectores de idioma.
- **Solo español:** ignora un `gemaot_lang=ca` previo, mantiene formato `es-ES` (`12.345,6`), buscador y menús en español y ayuda sin capítulo de idiomas.
- **Centralización TXT:** 0 botones de TXT completo fuera de Base de datos; un solo botón primario por estado; «Guardar copia TXT en…» con `userActivation.isActive`.
- **TXT real de 1,2 MB** (`164` máquinas, `220` partes, `199` documentos) importado, vinculado y reescrito automáticamente.
- **Fin de semana → lunes:** sábado 05/12/2026 y domingo 06/12/2026 pasan a lunes 07/12/2026; un plan semanal en sábado genera únicamente lunes.
- **QR 100 % offline:** PNG decodificado con **OpenCV** (`cv2.QRCodeDetector`), incluidos caracteres UTF-8 (`ñ`, tildes), conservado en el área de impresión.
- **Copia `.zip` de 89,0 MB:** escrita en **31 llamadas `write()`** por streaming; supera `zipfile.testzip()` de Python y los SHA-256 del manifiesto.
- **Android multiparte:** descarga y comparte cada parte con bytes idénticos y sin desbordamiento horizontal; **parte ausente** y **byte corrupto** abortan sin tocar estado ni IndexedDB (0 claves temporales); restauración atómica byte a byte y soporte **DEFLATE + ZIP64**.
- **Copia previa local:** `Backup/Antes_restaurar_*.txt` escrita con los datos previos antes de restaurar con carpeta conectada.
- **Offline total:** apertura directa `file://` con red cortada y recarga HTTP sin conexión mediante `sw.js`.
