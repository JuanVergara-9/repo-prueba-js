// ===== WORKSPACE - Funcionalidad Principal =====
// ===============================================
// INSTRUCCIONES PARA EL EXAMEN:
// ===============================================
// 1. Agregar tu código dentro de la función initWorkspace()
// 2. Usar workspaceContent para agregar elementos HTML
// 3. Usar las funciones helper para guardar/leer datos:
//    - saveWorkspaceData(key, data)  -> Guardar datos
//    - getWorkspaceData(key, defaultValue) -> Leer datos
// 4. Los datos se guardan automáticamente por usuario
// 5. El contenedor ya está conectado y se inicializa automáticamente
// ===============================================

// ===== Contenedor principal =====
const workspaceContent = document.getElementById("workspaceContent");

// ===== Función de inicialización =====
// Esta función se llama automáticamente cuando el usuario accede al workspace
function initWorkspace() {
    if (!workspaceContent) return;
    
    // Limpiar contenido previo
    workspaceContent.innerHTML = "";
    
    // ============================================
    // ⬇️ AQUÍ VA TU CÓDIGO DE LA FUNCIONALIDAD ⬇️
    // ============================================
    
    // Ejemplo para LISTA DE TAREAS:
    /*
    const container = document.createElement("div");
    container.className = "workspace-feature";
    
    const title = document.createElement("h3");
    title.textContent = "Lista de Tareas";
    container.appendChild(title);
    
    const inputContainer = document.createElement("div");
    inputContainer.style.display = "flex";
    inputContainer.style.gap = "0.5rem";
    inputContainer.style.marginBottom = "1rem";
    
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Nueva tarea";
    input.style.flex = "1";
    input.style.padding = "0.75rem";
    input.style.borderRadius = "8px";
    input.style.border = "1px solid #e0e0e0";
    
    const addBtn = document.createElement("button");
    addBtn.textContent = "Agregar";
    addBtn.className = "primary-btn";
    addBtn.onclick = () => {
        // Tu lógica aquí
    };
    
    inputContainer.appendChild(input);
    inputContainer.appendChild(addBtn);
    container.appendChild(inputContainer);
    
    const taskList = document.createElement("ul");
    taskList.className = "task-list";
    taskList.id = "taskList";
    container.appendChild(taskList);
    
    workspaceContent.appendChild(container);
    
    // Cargar tareas guardadas
    const tasks = getWorkspaceData("tasks", []);
    tasks.forEach(task => {
        // Renderizar tareas
    });
    */
    
    // Ejemplo para CALENDARIO:
    /*
    const container = document.createElement("div");
    container.className = "workspace-feature calendar-container";
    
    const header = document.createElement("div");
    header.className = "calendar-header";
    
    const prevBtn = document.createElement("button");
    prevBtn.textContent = "←";
    prevBtn.onclick = () => {
        // Navegar mes anterior
    };
    
    const monthTitle = document.createElement("h3");
    monthTitle.id = "monthTitle";
    monthTitle.textContent = "Enero 2025";
    
    const nextBtn = document.createElement("button");
    nextBtn.textContent = "→";
    nextBtn.onclick = () => {
        // Navegar mes siguiente
    };
    
    header.appendChild(prevBtn);
    header.appendChild(monthTitle);
    header.appendChild(nextBtn);
    container.appendChild(header);
    
    const grid = document.createElement("div");
    grid.className = "calendar-grid";
    grid.id = "calendarGrid";
    container.appendChild(grid);
    
    workspaceContent.appendChild(container);
    
    // Renderizar calendario
    renderCalendar();
    */
    
    // ============================================
    // ⬆️ FIN DE TU CÓDIGO ⬆️
    // ============================================
}

// ===== Función para obtener datos del usuario actual =====
function getCurrentWorkspaceUser() {
    const session = getSession();
    if (!session || !session.isLogged) {
        return null;
    }
    return findUser(session.username);
}

// ===== Función helper para guardar datos en localStorage =====
// Usar esta función para guardar datos específicos de la funcionalidad
function saveWorkspaceData(key, data) {
    const user = getCurrentWorkspaceUser();
    if (!user) return;
    
    const storageKey = `workspace_${user.usuario}_${key}`;
    localStorage.setItem(storageKey, JSON.stringify(data));
}

// ===== Función helper para leer datos de localStorage =====
// Usar esta función para leer datos específicos de la funcionalidad
function getWorkspaceData(key, defaultValue = null) {
    const user = getCurrentWorkspaceUser();
    if (!user) return defaultValue;
    
    const storageKey = `workspace_${user.usuario}_${key}`;
    const data = localStorage.getItem(storageKey);
    return data ? JSON.parse(data) : defaultValue;
}

// ===== Exportar funciones si es necesario =====
// Las funciones están disponibles globalmente para usar en el código de la funcionalidad

