/* ============================================================
   TERMINAL DE ESTUDIO — EP3 VidalCasino EKS
   Todos los comandos, explicaciones y datos reales del proyecto
   ============================================================ */

// ===== DATOS DE COMANDOS =====
const COMMANDS = {

  // ────────────────────────────────────────────
  // CLUSTER
  // ────────────────────────────────────────────
  "kubectl cluster-info": {
    category: "Cluster",
    syntax: "kubectl cluster-info",
    description: "Muestra la información del clúster y la URL del API Server.",
    output: `<span class="highlight">Kubernetes control plane</span> is running at https://ABCDEF1234.gr7.us-east-1.eks.amazonaws.com
<span class="highlight">CoreDNS</span> is running at https://ABCDEF1234.gr7.us-east-1.eks.amazonaws.com/api/v1/namespaces/kube-system/services/kube-dns:dns/proxy`,
    explanation: {
      que_hace: "Muestra dónde está corriendo el plano de control (API Server) y los servicios del clúster como CoreDNS.",
      cuando_usar: "Para verificar que estás conectado al clúster correcto y que el control plane responde.",
      conceptos: [
        "<strong>Control Plane:</strong> el cerebro de Kubernetes. Toma decisiones sobre el clúster (scheduling, escalado, etc.).",
        "<strong>API Server:</strong> la puerta de entrada. Todo comando kubectl pasa por aquí.",
        "<strong>CoreDNS:</strong> resuelve nombres internos (ej: bonos-service → IP del pod).",
        "<strong>etcd:</strong> la base de datos del clúster. Guarda TODO el estado (pods, services, secrets, etc.).",
        "<strong>Scheduler:</strong> decide en qué nodo corre cada pod nuevo."
      ],
      buenas_practicas: "Siempre correr este comando al conectarte a un clúster para confirmar que estás en el correcto.",
      errores_comunes: "Si da error de conexión, probablemente necesitas correr <code>aws eks update-kubeconfig</code> primero."
    }
  },

  "kubectl config current-context": {
    category: "Cluster",
    syntax: "kubectl config current-context",
    description: "Muestra a qué clúster está conectado tu kubectl actualmente.",
    output: `arn:aws:eks:us-east-1:181197202335:cluster/casino-eks`,
    explanation: {
      que_hace: "Muestra el 'contexto' activo: la combinación de clúster + usuario + namespace que kubectl usa por defecto.",
      cuando_usar: "Para confirmar que estás apuntando al clúster correcto antes de ejecutar comandos.",
      conceptos: [
        "<strong>Contexto:</strong> combinación de clúster + credenciales + namespace por defecto.",
        "<strong>ARN:</strong> Amazon Resource Name, identificador único del recurso en AWS.",
        "El ARN se descompone: <code>arn:aws:eks</code> (servicio) · <code>us-east-1</code> (región) · <code>181197202335</code> (cuenta) · <code>cluster/casino-eks</code> (recurso)."
      ],
      buenas_practicas: "Si manejas varios clústeres, siempre verificar el contexto antes de aplicar cambios.",
      errores_comunes: "Ejecutar comandos en el clúster equivocado por no verificar el contexto."
    }
  },

  "kubectl get nodes": {
    category: "Cluster",
    syntax: "kubectl get nodes [-o wide]",
    description: "Lista los nodos worker del clúster (las máquinas donde corren los pods).",
    output: `<span class="header-row">NAME                             STATUS   ROLES    AGE    VERSION</span>
ip-10-0-131-188.ec2.internal     <span class="running">Ready</span>    &lt;none&gt;   5d     v1.35
ip-10-0-140-83.ec2.internal      <span class="running">Ready</span>    &lt;none&gt;   5d     v1.35`,
    explanation: {
      que_hace: "Muestra los nodos worker del clúster — las instancias EC2 donde Kubernetes programa y ejecuta los pods.",
      cuando_usar: "Para verificar que los nodos están Ready y disponibles, o para ver cuántos nodos tienes.",
      conceptos: [
        "<strong>Worker Node:</strong> máquina (EC2) que ejecuta los pods. Tu clúster tiene 2 nodos t3.medium.",
        "<strong>Status Ready:</strong> el nodo está sano y puede recibir pods.",
        "<strong>Subredes privadas:</strong> tus nodos están en subredes privadas (no tienen IP pública). Salen a Internet por el NAT Gateway.",
        "Con <code>-o wide</code> ves la IP interna, la versión del SO y la zona de disponibilidad de cada nodo."
      ],
      buenas_practicas: "Verificar que todos los nodos estén Ready antes de desplegar. Si un nodo está NotReady, los pods de ese nodo se reprograman a otros.",
      errores_comunes: "Nodo en NotReady puede ser por falta de recursos, problemas de red, o credenciales expiradas del Learner Lab."
    }
  },

  "aws eks update-kubeconfig": {
    category: "Cluster",
    syntax: "aws eks update-kubeconfig --region us-east-1 --name casino-eks",
    description: "Configura kubectl para conectarse a tu clúster EKS.",
    output: `Updated context arn:aws:eks:us-east-1:181197202335:cluster/casino-eks in /home/cloudshell-user/.kube/config`,
    explanation: {
      que_hace: "Descarga las credenciales y la URL del clúster EKS y las guarda en el archivo kubeconfig (~/.kube/config). Después de esto, kubectl puede hablar con tu clúster.",
      cuando_usar: "Cada vez que abres una sesión nueva de CloudShell, o cuando reinicias el Learner Lab.",
      conceptos: [
        "<strong>kubeconfig:</strong> archivo que guarda los contextos (clúster + credenciales). kubectl lo lee para saber a dónde conectarse.",
        "<strong>--region:</strong> la región AWS donde está tu clúster (us-east-1 = Virginia).",
        "<strong>--name:</strong> el nombre de tu clúster EKS (casino-eks)."
      ],
      buenas_practicas: "Correr este comando SIEMPRE al abrir CloudShell. Sin él, kubectl no sabe a dónde conectarse.",
      errores_comunes: "Olvidar correrlo después de reiniciar el lab → todos los comandos kubectl fallan con error de conexión."
    }
  },

  "kubectl get namespaces": {
    category: "Cluster",
    syntax: "kubectl get namespaces",
    description: "Lista los namespaces (espacios de nombres) del clúster.",
    output: `<span class="header-row">NAME              STATUS   AGE</span>
default           <span class="running">Active</span>   5d
external-dns      <span class="running">Active</span>   5d
kube-node-lease   <span class="running">Active</span>   5d
kube-public       <span class="running">Active</span>   5d
kube-system       <span class="running">Active</span>   5d`,
    explanation: {
      que_hace: "Muestra los namespaces del clúster. Son como 'carpetas' que agrupan y aíslan recursos.",
      cuando_usar: "Para ver qué namespaces existen y entender la organización del clúster.",
      conceptos: [
        "<strong>default:</strong> donde están TODOS tus servicios (casino-frontend, backend, bonos, etc.).",
        "<strong>kube-system:</strong> componentes internos de Kubernetes (metrics-server, driver EBS, CoreDNS, kube-proxy).",
        "<strong>kube-public:</strong> información pública del clúster, accesible sin autenticación.",
        "<strong>kube-node-lease:</strong> señales de vida (heartbeats) de los nodos para detectar caídas rápido.",
        "<strong>external-dns:</strong> add-on de EKS para sincronizar DNS con Route 53."
      ],
      buenas_practicas: "Tus recursos van en default. No tocar kube-system salvo para instalar componentes como metrics-server.",
      errores_comunes: "Buscar tus pods en kube-system en vez de default. Tus servicios están en default."
    }
  },

  "kubectl version": {
    category: "Cluster",
    syntax: "kubectl version",
    description: "Muestra la versión del cliente kubectl y del servidor Kubernetes.",
    output: `Client Version: v1.35.0
Server Version: v1.35.0`,
    explanation: {
      que_hace: "Muestra la versión de kubectl (tu herramienta local) y la versión de Kubernetes del clúster.",
      cuando_usar: "Para verificar compatibilidad entre tu kubectl y el clúster.",
      conceptos: [
        "<strong>Client Version:</strong> la versión de kubectl instalada en tu máquina/CloudShell.",
        "<strong>Server Version:</strong> la versión de Kubernetes que corre en tu clúster EKS (v1.35)."
      ],
      buenas_practicas: "El cliente y servidor deben estar en versiones compatibles (±1 versión menor).",
      errores_comunes: "Usar un kubectl muy viejo con un clúster nuevo puede causar errores de API."
    }
  },

  // ────────────────────────────────────────────
  // PODS
  // ────────────────────────────────────────────
  "kubectl get pods": {
    category: "Pods",
    syntax: "kubectl get pods [-o wide] [-l app=nombre]",
    description: "Lista todos los pods del namespace actual con su estado.",
    output: `<span class="header-row">NAME                                    READY   STATUS    RESTARTS   AGE</span>
apuestas-service-598d565c7f-bckgz       <span class="running">1/1     Running</span>   0          31s
bonos-service-547db88696-7mjd8          <span class="running">1/1     Running</span>   0          34s
casino-backend-5c7fc5f6b7-hb59k         <span class="running">1/1     Running</span>   0          31s
casino-frontend-d8cd57b7f-2tq2d         <span class="running">1/1     Running</span>   0          12m
casino-frontend-d8cd57b7f-gwbtl         <span class="running">1/1     Running</span>   0          12m
estadisticas-service-768b7d7688-rbkps   <span class="running">1/1     Running</span>   0          31s
postgres-65cb69bfd4-nrkkz               <span class="running">1/1     Running</span>   0          10m`,
    explanation: {
      que_hace: "Muestra todos los pods corriendo en el namespace default. Cada pod es una instancia de un contenedor ejecutándose.",
      cuando_usar: "Es el comando más usado. Lo corres para ver si todo está arriba, diagnosticar problemas, verificar deploys.",
      conceptos: [
        "<strong>READY 1/1:</strong> 1 contenedor listo de 1 total. Si dice 0/1, el pod no está listo (readiness falla).",
        "<strong>STATUS Running:</strong> el pod está corriendo. Otros estados: Pending (esperando nodo), CrashLoopBackOff (crashea en bucle), ImagePullBackOff (no encuentra la imagen), ContainerCreating (arrancando).",
        "<strong>RESTARTS:</strong> cuántas veces Kubernetes reinició el pod. Muchos restarts = problema (liveness falla o el proceso crashea).",
        "<strong>AGE:</strong> cuánto tiempo lleva corriendo.",
        "Con <code>-o wide</code> ves en qué nodo está cada pod.",
        "Con <code>-l app=bonos-service</code> filtras solo los pods de un servicio."
      ],
      buenas_practicas: "Revisar regularmente. Si ves RESTARTS alto o STATUS diferente de Running, investigar con describe y logs.",
      errores_comunes: "CrashLoopBackOff con muchos restarts usualmente indica un error en el código o una dependencia faltante (BD, variable de entorno, etc.)."
    }
  },

  "kubectl describe pod": {
    category: "Pods",
    syntax: "kubectl describe pod <nombre-pod>",
    description: "Muestra el detalle completo de un pod: eventos, probes, variables, nodo, imagen, etc.",
    output: `Name:           bonos-service-547db88696-7mjd8
Namespace:      default
Node:           ip-10-0-131-188.ec2.internal
Status:         Running
IP:             10.0.131.45
Containers:
  bonos-service:
    Image:          181197202335.dkr.ecr.us-east-1.amazonaws.com/bonos-service:latest
    Port:           8004/TCP
    <span class="highlight">Liveness:       http-get http://:8004/livez delay=10s period=15s</span>
    <span class="highlight">Readiness:      http-get http://:8004/readyz delay=5s period=10s</span>
    Environment:
      DB_HOST:      postgres-service
      DB_USER:      &lt;set to secret 'casino-secrets' key 'DB_USER'&gt;
Events:
  Normal   Scheduled  Successfully assigned to ip-10-0-131-188
  Normal   Pulled     Container image pulled
  Normal   Started    Started container bonos-service`,
    explanation: {
      que_hace: "Muestra TODA la información de un pod: en qué nodo corre, qué imagen usa, las sondas configuradas, las variables de entorno, y los eventos (scheduling, pulls, errores).",
      cuando_usar: "Para diagnosticar problemas. Si un pod no arranca o se reinicia, aquí ves POR QUÉ en la sección Events.",
      conceptos: [
        "<strong>Events:</strong> la sección más importante para debugging. Muestra errores de scheduling (no cabe en ningún nodo), de imagen (no la encuentra en ECR), de probes (liveness/readiness fallando).",
        "<strong>Liveness / Readiness:</strong> muestra la config de cada sonda (ruta, puerto, tiempos).",
        "<strong>Environment:</strong> las variables de entorno inyectadas (incluye refs a secrets)."
      ],
      buenas_practicas: "Primer comando a correr cuando algo falla. Los Events al final dan la causa exacta del problema.",
      errores_comunes: "No mirar los Events y asumir que el problema es otro. El describe casi siempre tiene la respuesta."
    }
  },

  "kubectl logs": {
    category: "Pods",
    syntax: "kubectl logs <pod> [--previous] [--tail=N]",
    description: "Muestra los logs (salida de consola) de un pod.",
    output: `[PG] Conexión establecida (intento 1)
[SEED] Usuarios demo verificados
[API] Casino escuchando en http://0.0.0.0:3000`,
    explanation: {
      que_hace: "Muestra lo que el contenedor imprime en consola (stdout/stderr). Es como ver el console.log del servicio.",
      cuando_usar: "Para ver si el servicio arrancó bien, diagnosticar errores de la aplicación, o verificar que conecta a la BD.",
      conceptos: [
        "<strong>--previous:</strong> muestra los logs del intento anterior (el que crasheó). MUY útil para CrashLoopBackOff.",
        "<strong>--tail=20:</strong> muestra solo las últimas 20 líneas.",
        "<strong>-l app=casino-backend:</strong> logs de todos los pods de ese servicio.",
        "Los logs son efímeros: se pierden si el pod se borra. Para persistencia se usa CloudWatch."
      ],
      buenas_practicas: "Usar --previous cuando el pod está en CrashLoop para ver el error que lo mató.",
      errores_comunes: "Intentar ver logs de un pod que ya fue borrado (usar --previous del pod nuevo, no del viejo)."
    }
  },

  "kubectl delete pod": {
    category: "Pods",
    syntax: "kubectl delete pod <nombre> | kubectl delete pod -l app=<servicio>",
    description: "Elimina un pod. Si pertenece a un Deployment, Kubernetes crea uno nuevo automáticamente.",
    output: `pod "bonos-service-547db88696-7mjd8" <span class="error">deleted</span> from default namespace`,
    explanation: {
      que_hace: "Borra el pod del clúster. Si está gestionado por un Deployment (como todos los tuyos), el ReplicaSet detecta que falta una réplica y crea un pod nuevo INMEDIATAMENTE.",
      cuando_usar: "Para demostrar autorrecuperación (defensa), forzar un reinicio limpio, o limpiar pods problemáticos.",
      conceptos: [
        "<strong>Autorrecuperación:</strong> Kubernetes mantiene el estado deseado. Si borras un pod, detecta la diferencia y crea uno nuevo. SIN intervención manual.",
        "<strong>ReplicaSet:</strong> el controlador que vigila que siempre haya el número de réplicas deseado.",
        "<strong>-l app=bonos-service:</strong> borra todos los pods con esa etiqueta."
      ],
      buenas_practicas: "Perfecto para demostrar self-healing en la defensa. Borras un pod → aparece uno nuevo con AGE de pocos segundos.",
      errores_comunes: "Borrar pods de kube-system (metrics-server, etc.) puede romper funcionalidades del clúster."
    }
  },

  // ────────────────────────────────────────────
  // HPA
  // ────────────────────────────────────────────
  "kubectl get hpa": {
    category: "HPA",
    syntax: "kubectl get hpa",
    description: "Muestra los Horizontal Pod Autoscalers y su estado actual (% de uso y réplicas).",
    output: `<span class="header-row">NAME                   REFERENCE                     TARGETS                        MINPODS   MAXPODS   REPLICAS   AGE</span>
apuestas-service-hpa   Deployment/apuestas-service   <span class="running">cpu: 2%/50%</span>, memory: 33%/70%   2         6         2          28m
casino-frontend-hpa    Deployment/casino-frontend    <span class="running">cpu: 2%/50%</span>, memory: 5%/70%    2         6         2          28m`,
    explanation: {
      que_hace: "Muestra los autoscalers configurados: qué Deployment controlan, el uso actual vs el umbral, y cuántas réplicas hay.",
      cuando_usar: "Para monitorear el escalado. Es EL comando para la defensa — muestra en tiempo real cómo el HPA reacciona a la carga.",
      conceptos: [
        "<strong>TARGETS cpu: 2%/50%:</strong> uso actual 2%, umbral 50%. Cuando el uso supere 50%, el HPA escala.",
        "<strong>MINPODS 2 / MAXPODS 6:</strong> rango de escalado. Nunca baja de 2 ni sube de 6.",
        "<strong>REPLICAS:</strong> cuántas réplicas tiene ahora. Cambia en tiempo real según la carga.",
        "<strong>Fórmula:</strong> réplicas = actuales × (uso_actual / uso_objetivo). Ejemplo: 2 × (168/50) = 6.7 → se redondea a 6 (el máximo)."
      ],
      buenas_practicas: "Usar watch -n 5 kubectl get hpa durante pruebas de carga para ver el escalado en vivo.",
      errores_comunes: "Si TARGETS dice <unknown>, falta metrics-server o los pods no tienen resources.requests definidos."
    }
  },

  "kubectl describe hpa": {
    category: "HPA",
    syntax: "kubectl describe hpa <nombre>",
    description: "Muestra el detalle del HPA: métricas, eventos de escalado y condiciones.",
    output: `Name:              casino-frontend-hpa
Reference:         Deployment/casino-frontend
Metrics:
  "cpu" resource utilization (target 50%):     2% / 50%
  "memory" resource utilization (target 70%):  5% / 70%
Min replicas:      2
Max replicas:      6
Deployment pods:   2 current / 2 desired
Conditions:
  AbleToScale    True    ReadyForNewScale
  ScalingActive  True    ValidMetricFound
Events:
  Normal  SuccessfulRescale  Scaled up to 6 replicas
  Normal  SuccessfulRescale  Scaled down to 2 replicas`,
    explanation: {
      que_hace: "Muestra el detalle completo del HPA: qué métricas usa, los umbrales, el historial de eventos de escalado.",
      cuando_usar: "Para ver CUÁNDO y POR QUÉ escaló (o no escaló). Los Events muestran cada cambio de réplicas.",
      conceptos: [
        "<strong>AbleToScale True:</strong> el HPA puede escalar (tiene métricas disponibles).",
        "<strong>ScalingActive True:</strong> está monitoreando activamente.",
        "<strong>SuccessfulRescale:</strong> evento de escalado exitoso (subió o bajó réplicas).",
        "<strong>2 current / 2 desired:</strong> estado actual vs deseado."
      ],
      buenas_practicas: "Revisar los Events para confirmar que el HPA realmente escaló durante la prueba de carga (para evidencias).",
      errores_comunes: "Si FailedGetResourceMetric aparece, metrics-server no está funcionando."
    }
  },

  "kubectl top pods": {
    category: "HPA",
    syntax: "kubectl top pods",
    description: "Muestra el uso real de CPU y memoria de cada pod (requiere metrics-server).",
    output: `<span class="header-row">NAME                                    CPU(cores)   MEMORY(bytes)</span>
apuestas-service-598d565c7f-bckgz       1m           64Mi
bonos-service-547db88696-7mjd8          2m           58Mi
casino-backend-5c7fc5f6b7-hb59k         3m           75Mi
casino-frontend-d8cd57b7f-2tq2d         1m           4Mi
estadisticas-service-768b7d7688-rbkps   1m           52Mi
postgres-65cb69bfd4-nrkkz               5m           48Mi`,
    explanation: {
      que_hace: "Muestra el consumo real de CPU (en millicores) y memoria (en MiB) de cada pod en este momento.",
      cuando_usar: "Para monitorear recursos, verificar que metrics-server funciona, y entender el consumo de cada servicio.",
      conceptos: [
        "<strong>CPU millicores (m):</strong> 1000m = 1 CPU completa. 3m = 0.3% de un CPU. Tus pods usan muy poco en reposo.",
        "<strong>Memory MiB:</strong> megabytes de RAM usados.",
        "<strong>metrics-server:</strong> el componente que recolecta estas métricas. Sin él, este comando y el HPA no funcionan."
      ],
      buenas_practicas: "Comparar con los resources.requests para ver si están bien dimensionados (ni muy altos ni muy bajos).",
      errores_comunes: "Error 'Metrics API not available' = metrics-server no está instalado o no funciona."
    }
  },

  "kubectl top nodes": {
    category: "HPA",
    syntax: "kubectl top nodes",
    description: "Muestra el uso de CPU y memoria de los nodos worker.",
    output: `<span class="header-row">NAME                             CPU(cores)   CPU%   MEMORY(bytes)   MEMORY%</span>
ip-10-0-131-188.ec2.internal     68m          3%     632Mi           18%
ip-10-0-140-83.ec2.internal      45m          2%     580Mi           16%`,
    explanation: {
      que_hace: "Muestra cuánto están usando los nodos del clúster. Ayuda a saber si hay capacidad para más pods.",
      cuando_usar: "Para evaluar si necesitas más nodos o si los actuales están subutilizados.",
      conceptos: [
        "<strong>CPU%:</strong> porcentaje del total del nodo. t3.medium tiene 2 vCPUs = 2000m.",
        "<strong>MEMORY%:</strong> porcentaje de los ~4GB de RAM del t3.medium.",
        "Si un nodo está al 80%+ de CPU o memoria, los pods nuevos podrían no caber ahí."
      ],
      buenas_practicas: "Monitorear antes de la defensa para saber si hay espacio para el escalado del HPA.",
      errores_comunes: "Pods en Pending por 'Insufficient cpu/memory' = los nodos están llenos."
    }
  },

  // ────────────────────────────────────────────
  // READINESS / LIVENESS
  // ────────────────────────────────────────────
  "curl livez": {
    category: "Readiness y Liveness",
    syntax: "kubectl exec <pod> -- python -c \"import urllib.request; r=urllib.request.urlopen('http://localhost:8004/livez'); print(r.status, r.read().decode())\"",
    description: "Prueba la sonda liveness (/livez) desde dentro del pod.",
    output: `200 {"status": "alive", "uptime": 145.23}`,
    explanation: {
      que_hace: "Envía una petición HTTP a /livez dentro del pod. Si responde 200, el proceso está vivo.",
      cuando_usar: "Para verificar que las sondas funcionan correctamente (Evidencia N°8).",
      conceptos: [
        "<strong>Liveness Probe (/livez):</strong> responde 200 SIEMPRE que el proceso esté corriendo. NO depende de la BD.",
        "<strong>Si falla:</strong> Kubernetes REINICIA el pod (lo mata y crea uno nuevo).",
        "<strong>¿Por qué no depende de la BD?</strong> Porque si la BD se cae temporalmente, no queremos reiniciar el pod innecesariamente. Solo queremos reiniciarlo si el proceso REALMENTE se colgó.",
        "<strong>Puerto:</strong> cada servicio tiene su puerto: bonos=8004, apuestas=8005, estadisticas=8006, backend=3000."
      ],
      buenas_practicas: "La liveness nunca debe depender de servicios externos (BD, APIs). Solo del proceso local.",
      errores_comunes: "Si /livez depende de la BD y esta se cae, Kubernetes reinicia TODOS los pods en cascada — desastre."
    }
  },

  "curl readyz": {
    category: "Readiness y Liveness",
    syntax: "kubectl exec <pod> -- python -c \"import urllib.request; r=urllib.request.urlopen('http://localhost:8004/readyz'); print(r.status, r.read().decode())\"",
    description: "Prueba la sonda readiness (/readyz) desde dentro del pod. Verifica la conexión a PostgreSQL.",
    output: `200 {"status": "ready", "db": "up"}`,
    explanation: {
      que_hace: "Envía una petición HTTP a /readyz. Hace un SELECT 1 contra PostgreSQL para verificar la conexión.",
      cuando_usar: "Para verificar que el pod puede atender peticiones (tiene BD disponible).",
      conceptos: [
        "<strong>Readiness Probe (/readyz):</strong> verifica la conexión a PostgreSQL con un SELECT 1.",
        "<strong>Responde 200:</strong> la BD está disponible → el pod recibe tráfico del Service.",
        "<strong>Responde 503:</strong> la BD no responde → Kubernetes SACA el pod del balanceo (NO lo reinicia).",
        "<strong>Diferencia clave con liveness:</strong> readiness saca del balanceo, liveness reinicia. Son complementarias.",
        "<strong>Escenario real:</strong> si Postgres se cae un momento → readyz da 503 → el pod sale del balanceo → cuando Postgres vuelve → readyz da 200 → el pod vuelve a recibir tráfico. SIN reiniciarlo."
      ],
      buenas_practicas: "Readiness puede depender de servicios externos (BD). Su propósito es justamente verificar esas dependencias.",
      errores_comunes: "Confundir readiness con liveness. Readiness = '¿puedo atender?', Liveness = '¿estoy vivo?'."
    }
  },

  // ────────────────────────────────────────────
  // ESCALADO
  // ────────────────────────────────────────────
  "kubectl scale": {
    category: "Escalado",
    syntax: "kubectl scale deployment <nombre> --replicas=N",
    description: "Cambia manualmente el número de réplicas de un Deployment.",
    output: `deployment.apps/casino-frontend scaled`,
    explanation: {
      que_hace: "Ajusta el número de réplicas (pods) de un Deployment. Kubernetes crea o elimina pods para llegar al número deseado.",
      cuando_usar: "Para escalar manualmente (hacer espacio, subir capacidad temporal, reducir costos).",
      conceptos: [
        "<strong>Réplica:</strong> una instancia (pod) del servicio. Más réplicas = más capacidad.",
        "<strong>Escalado manual vs HPA:</strong> scale es manual; el HPA escala automáticamente según métricas.",
        "<strong>Si tienes HPA:</strong> el HPA puede revertir tu cambio manual. El HPA tiene prioridad."
      ],
      buenas_practicas: "Útil para emergencias (subir réplicas rápido) o para reducir réplicas y hacer espacio en los nodos.",
      errores_comunes: "Escalar a más réplicas de las que caben en los nodos → pods quedan en Pending."
    }
  },

  "kubectl get deployments": {
    category: "Escalado",
    syntax: "kubectl get deployments",
    description: "Lista los Deployments con sus réplicas deseadas, actuales y disponibles.",
    output: `<span class="header-row">NAME                   READY   UP-TO-DATE   AVAILABLE   AGE</span>
apuestas-service       <span class="running">1/1</span>     1            1           49m
bonos-service          <span class="running">1/1</span>     1            1           49m
casino-backend         <span class="running">1/1</span>     1            1           44m
casino-frontend        <span class="running">2/2</span>     2            2           53m
estadisticas-service   <span class="running">1/1</span>     1            1           49m
postgres               <span class="running">1/1</span>     1            1           53m`,
    explanation: {
      que_hace: "Muestra todos los Deployments y su estado: cuántas réplicas deseadas/listas/disponibles hay.",
      cuando_usar: "Para ver el estado general de todos los servicios de un vistazo.",
      conceptos: [
        "<strong>READY 2/2:</strong> 2 réplicas deseadas, 2 listas. Si dice 1/2, falta una réplica por arrancar.",
        "<strong>UP-TO-DATE:</strong> cuántas tienen la imagen más reciente (tras un deploy).",
        "<strong>AVAILABLE:</strong> cuántas están disponibles para recibir tráfico.",
        "<strong>Deployment:</strong> el controlador que gestiona las réplicas y las actualizaciones (rolling update)."
      ],
      buenas_practicas: "Verificar que READY coincida con el número deseado. Si no, hay pods que no están arrancando.",
      errores_comunes: "Ver 0/1 en READY = el pod no arranca. Investigar con describe pod y logs."
    }
  },

  "kubectl rollout": {
    category: "Escalado",
    syntax: "kubectl rollout status|restart|history deployment/<nombre>",
    description: "Gestiona el rollout (despliegue) de un Deployment.",
    output: `<span class="header-row">REVISION  CHANGE-CAUSE</span>
1         &lt;none&gt;
2         &lt;none&gt;
3         &lt;none&gt;
5         &lt;none&gt;
6         &lt;none&gt;
7         &lt;none&gt;
8         &lt;none&gt;
9         &lt;none&gt;
10        &lt;none&gt;`,
    explanation: {
      que_hace: "Gestiona los despliegues. Tiene tres subcomandos principales.",
      cuando_usar: "Para verificar que un deploy terminó (status), reiniciar pods (restart), o ver el historial (history).",
      conceptos: [
        "<strong>rollout status:</strong> espera y muestra el progreso de un deploy. Sale cuando termina o falla (con --timeout).",
        "<strong>rollout restart:</strong> reinicia todos los pods del Deployment (crea nuevos y termina viejos). Útil para forzar que tomen una imagen nueva.",
        "<strong>rollout history:</strong> muestra las revisiones (cada deploy genera una). Útil para evidencia N°25.",
        "<strong>Rolling update:</strong> Kubernetes actualiza los pods uno por uno, manteniendo disponibilidad."
      ],
      buenas_practicas: "Usar rollout status --timeout=180s en los pipelines para verificar que el deploy terminó.",
      errores_comunes: "Timeout en rollout status = los pods nuevos no están arrancando. Revisar con describe pod."
    }
  },

  // ────────────────────────────────────────────
  // SERVICIOS Y LOAD BALANCER
  // ────────────────────────────────────────────
  "kubectl get services": {
    category: "Load Balancer",
    syntax: "kubectl get services",
    description: "Lista los Services del clúster (ClusterIP, LoadBalancer, etc.).",
    output: `<span class="header-row">NAME                  TYPE           CLUSTER-IP       EXTERNAL-IP                                     PORT(S)        AGE</span>
apuestas-service      ClusterIP      172.20.45.123    &lt;none&gt;                                          8005/TCP       49m
bonos-service         ClusterIP      172.20.78.45     &lt;none&gt;                                          8004/TCP       49m
casino-backend        ClusterIP      172.20.12.89     &lt;none&gt;                                          3000/TCP       44m
<span class="highlight">casino-frontend       LoadBalancer   172.20.177.188   abe9f9ff...us-east-1.elb.amazonaws.com           80:31315/TCP   53m</span>
estadisticas-service  ClusterIP      172.20.34.67     &lt;none&gt;                                          8006/TCP       49m
postgres-service      ClusterIP      172.20.90.12     &lt;none&gt;                                          5432/TCP       53m`,
    explanation: {
      que_hace: "Muestra todos los Services: cómo se expone cada servicio y su IP/puerto.",
      cuando_usar: "Para ver la URL del frontend (EXTERNAL-IP), verificar que los servicios internos existen, y confirmar los puertos.",
      conceptos: [
        "<strong>ClusterIP:</strong> solo accesible DENTRO del clúster. Los backends y Postgres usan este tipo. No expuesto a Internet.",
        "<strong>LoadBalancer:</strong> crea un ELB (Elastic Load Balancer) de AWS con una URL pública. Solo el frontend lo usa.",
        "<strong>EXTERNAL-IP:</strong> la URL pública del ELB. Es la dirección que los usuarios usan para acceder al casino.",
        "<strong>NodePort:</strong> otro tipo de Service (no lo usamos). Abre un puerto en cada nodo.",
        "<strong>DNS interno:</strong> cada Service tiene un nombre DNS dentro del clúster: casino-backend → resuelve a 172.20.12.89."
      ],
      buenas_practicas: "Solo exponer públicamente (LoadBalancer) lo estrictamente necesario. Backends internos = ClusterIP.",
      errores_comunes: "Olvidar que ClusterIP NO es accesible desde fuera del clúster. Para probar backends, usar kubectl exec o kubectl run."
    }
  },

  "kubectl get secret": {
    category: "Load Balancer",
    syntax: "kubectl get secret [nombre]",
    description: "Lista los secrets de Kubernetes (credenciales cifradas).",
    output: `<span class="header-row">NAME             TYPE     DATA   AGE</span>
casino-secrets   Opaque   4      60m`,
    explanation: {
      que_hace: "Muestra los secrets almacenados en el clúster. Muestra el nombre, tipo y cantidad de claves, pero NUNCA los valores.",
      cuando_usar: "Para verificar que el secret existe y tiene las claves esperadas (Evidencia N°20).",
      conceptos: [
        "<strong>casino-secrets:</strong> tu secret con 4 claves: DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET.",
        "<strong>Opaque:</strong> tipo genérico de secret (datos arbitrarios).",
        "<strong>DATA 4:</strong> tiene 4 claves almacenadas.",
        "<strong>Inyección:</strong> se inyecta en los pods como variables de entorno mediante secretKeyRef.",
        "<strong>Seguridad:</strong> nunca versionar el secret real en Git. Solo un .example con valores falsos."
      ],
      buenas_practicas: "Usar kubectl get secret (sin -o yaml) para las capturas. NUNCA mostrar los valores.",
      errores_comunes: "Copiar el secret real a Git. Usar kubectl get secret -o yaml expone los valores en base64."
    }
  },

  "kubectl get pvc": {
    category: "Load Balancer",
    syntax: "kubectl get pvc",
    description: "Lista los PersistentVolumeClaims (solicitudes de almacenamiento persistente).",
    output: `<span class="header-row">NAME           STATUS   VOLUME                                     CAPACITY   ACCESS MODES   STORAGECLASS   AGE</span>
postgres-pvc   <span class="running">Bound</span>    pvc-8b93b841-0660-4d3b-8424-27e54ff8a6c5   5Gi        RWO            gp2            14m`,
    explanation: {
      que_hace: "Muestra los volúmenes persistentes solicitados. El PVC de Postgres usa un disco EBS de 5GB.",
      cuando_usar: "Para verificar que el almacenamiento persistente está provisionado y enlazado (Bound).",
      conceptos: [
        "<strong>PVC (PersistentVolumeClaim):</strong> una solicitud de almacenamiento. Kubernetes provisiona un disco real (EBS) para cumplirla.",
        "<strong>Bound:</strong> el volumen está asignado y montado. Pending = esperando (driver EBS o permisos).",
        "<strong>gp2:</strong> el tipo de disco EBS (General Purpose SSD).",
        "<strong>RWO (ReadWriteOnce):</strong> solo un nodo puede montarlo a la vez.",
        "<strong>¿Por qué PVC?</strong> Sin él, Postgres usaba emptyDir (efímero): al reiniciarse el pod, se perdían TODOS los datos. Con PVC, los datos sobreviven reinicios."
      ],
      buenas_practicas: "Siempre usar PVC para bases de datos. emptyDir = datos efímeros que se pierden.",
      errores_comunes: "PVC en Pending: falta el driver EBS CSI o el hop limit del IMDS es muy bajo (fix: subir a 3)."
    }
  },

  // ────────────────────────────────────────────
  // PRUEBAS DE CARGA
  // ────────────────────────────────────────────
  "k6 run": {
    category: "Pruebas de carga",
    syntax: "TARGET_URL=\"http://...elb.amazonaws.com\" k6 run carga.js",
    description: "Ejecuta una prueba de carga con k6 contra la URL del casino.",
    output: `     ✓ status es 200

     checks.....................: 100.00% ✓ 22332      ✗ 0
     data_received..............: 33 MB   180 kB/s
   ✓ http_req_duration..........: avg=2.01ms  p(95)=<span class="running">3.8ms</span>
   ✓ http_req_failed............: <span class="running">0.00%</span>   ✓ 0   ✗ 22332
     http_reqs..................: 22332   <span class="highlight">123.8/s</span>
     vus........................: 1       min=1  max=99
     vus_max....................: 100     min=100 max=100

running (3m00.4s), 000/100 VUs, 22332 complete iterations`,
    explanation: {
      que_hace: "k6 simula usuarios virtuales concurrentes haciendo peticiones HTTP a tu casino. Mide latencia, errores y throughput.",
      cuando_usar: "Para probar que el sistema aguanta carga y para demostrar que el HPA escala.",
      conceptos: [
        "<strong>VUs (Virtual Users):</strong> usuarios simulados concurrentes. Usaste hasta 100.",
        "<strong>p(95) = 3.8ms:</strong> el 95% de las peticiones tardó menos de 3.8ms. Tu objetivo era <2000ms → cumplido con margen.",
        "<strong>http_req_failed 0.00%:</strong> ninguna petición falló. Objetivo <1% → cumplido.",
        "<strong>http_reqs 22332:</strong> total de peticiones en 3 minutos (~124/segundo).",
        "<strong>stages:</strong> etapas de la prueba: sube a 50 VUs en 30s, mantiene 100 por 2min, baja a 0 en 30s.",
        "<strong>thresholds:</strong> objetivos (SLOs) que k6 evalúa automáticamente (✓ = cumplido, ✗ = fallido)."
      ],
      buenas_practicas: "Definir thresholds (SLOs) claros antes de la prueba. Guardar el resultado en un archivo para evidencia.",
      errores_comunes: "El frontend Nginx sirve estáticos tan rápido que no genera carga de CPU significativa. Para mostrar el HPA escalando, se necesita carga de CPU real (loops)."
    }
  },

  "watch kubectl get hpa": {
    category: "Pruebas de carga",
    syntax: "watch -n 5 'kubectl get hpa; kubectl get pods -l app=casino-frontend'",
    description: "Observa el HPA y los pods en tiempo real (refresca cada 5 segundos).",
    output: `Every 5.0s: kubectl get hpa; kubectl get pods -l app=casino-frontend

<span class="header-row">NAME                   REFERENCE                    TARGETS                         MINPODS   MAXPODS   REPLICAS</span>
casino-frontend-hpa   Deployment/casino-frontend   <span class="error">cpu: 168%/50%</span>, memory: 5%/70%   2         6         <span class="highlight">6</span>
<span class="header-row">---PODS---</span>
casino-frontend-84885cd4f-26qh9   <span class="running">1/1     Running</span>   0          77s
casino-frontend-84885cd4f-4nvn5   <span class="running">1/1     Running</span>   0          92s
casino-frontend-84885cd4f-4xzfr   <span class="running">1/1     Running</span>   0          19h
casino-frontend-84885cd4f-7xnp8   <span class="running">1/1     Running</span>   0          77s
casino-frontend-84885cd4f-9xpp2   <span class="running">1/1     Running</span>   0          19h
casino-frontend-84885cd4f-fgc8w   <span class="running">1/1     Running</span>   0          77s`,
    explanation: {
      que_hace: "Refresca la vista del HPA y los pods cada 5 segundos, mostrando en vivo cómo escala el sistema.",
      cuando_usar: "DURANTE la prueba de carga — es la mejor forma de demostrar el escalado en la defensa.",
      conceptos: [
        "<strong>watch -n 5:</strong> repite el comando cada 5 segundos.",
        "<strong>CPU 168%/50%:</strong> uso muy por encima del umbral → el HPA escaló al máximo (6 réplicas).",
        "<strong>REPLICAS 6:</strong> el HPA creó 4 pods nuevos (pasó de 2 a 6).",
        "<strong>Pods nuevos (AGE 77s-92s):</strong> creados por el autoescalado. Los de 19h son los originales.",
        "<strong>Ctrl+C:</strong> para salir del watch."
      ],
      buenas_practicas: "Para la defensa: lanzar carga de CPU → abrir watch → mostrar cómo REPLICAS sube de 2 a 6 en vivo.",
      errores_comunes: "Olvidar detener la carga de CPU después (kubectl rollout restart para limpiar los loops)."
    }
  },

  // ────────────────────────────────────────────
  // AWS EKS
  // ────────────────────────────────────────────
  "kubectl get storageclass": {
    category: "AWS EKS",
    syntax: "kubectl get storageclass",
    description: "Lista las clases de almacenamiento disponibles en el clúster.",
    output: `<span class="header-row">NAME   PROVISIONER             RECLAIMPOLICY   VOLUMEBINDINGMODE      AGE</span>
gp2    kubernetes.io/aws-ebs   Delete          WaitForFirstConsumer   21h`,
    explanation: {
      que_hace: "Muestra las StorageClasses: las 'recetas' para crear volúmenes de almacenamiento.",
      cuando_usar: "Para verificar que el clúster puede provisionar discos EBS para PostgreSQL.",
      conceptos: [
        "<strong>gp2:</strong> General Purpose SSD de AWS. El tipo de disco EBS más común.",
        "<strong>WaitForFirstConsumer:</strong> el disco se crea solo cuando un pod lo necesita (no antes). Así se crea en la misma zona del pod.",
        "<strong>Delete:</strong> si borras el PVC, el disco también se borra.",
        "<strong>EBS CSI Driver:</strong> el componente que conecta Kubernetes con los discos EBS de AWS. Sin él, los PVC quedan en Pending."
      ],
      buenas_practicas: "Verificar que el EBS CSI driver está instalado (kubectl get pods -n kube-system | grep ebs).",
      errores_comunes: "PVC en Pending forever = falta el driver EBS CSI o el hop limit del IMDS es muy bajo."
    }
  },

  "fix imds hop limit": {
    category: "AWS EKS",
    syntax: "aws ec2 modify-instance-metadata-options --instance-id <id> --http-put-response-hop-limit 3",
    description: "Sube el hop limit del IMDS para que el driver EBS CSI pueda obtener credenciales.",
    output: `Ajustando i-01c00d5c2c1c6e2ee...
i-01c00d5c2c1c6e2ee
Ajustando i-091de780abfbb58fd...
i-091de780abfbb58fd`,
    explanation: {
      que_hace: "Aumenta el límite de saltos de red del servicio de metadatos (IMDS) de las instancias EC2. Permite que los pods accedan a las credenciales IAM del nodo.",
      cuando_usar: "Cuando el PVC de Postgres queda en Pending con error 'no EC2 IMDS role found'. Necesario CADA VEZ que reinicias el Learner Lab.",
      conceptos: [
        "<strong>IMDS (Instance Metadata Service):</strong> servicio de AWS que provee credenciales IAM a los pods.",
        "<strong>Hop limit:</strong> cuántos saltos de red se permiten para alcanzar el IMDS. Los pods están a 2 saltos del nodo → necesitan hop limit ≥ 2 (recomendado 3).",
        "<strong>¿Por qué falla?</strong> EKS crea los nodos con hop limit 1 (solo el propio nodo accede). Los pods necesitan 2+ saltos.",
        "<strong>Learner Lab:</strong> no permite IRSA (IAM Roles for Service Accounts), que es la solución real. El hop limit es el workaround."
      ],
      buenas_practicas: "Correr este fix INMEDIATAMENTE después de reiniciar el lab, ANTES de que Postgres falle.",
      errores_comunes: "Olvidar correrlo al reiniciar el lab → Postgres queda en Pending → todos los backends crashean."
    }
  }
};

// ===== CATEGORIAS con sus iconos =====
const CATEGORIES = {
  "Cluster": "⎈",
  "Pods": "📦",
  "HPA": "📊",
  "Readiness y Liveness": "💓",
  "Escalado": "⬆️",
  "Load Balancer": "🌐",
  "Pruebas de carga": "🔥",
  "AWS EKS": "☁️"
};

// ===== HISTORIAL =====
let commandHistory = [];
let historyIndex = -1;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  buildSidebar();
  showWelcome();
  setupInput();
  setupSearch();
  setupButtons();
  setupHamburger();
});

// ===== SIDEBAR =====
function buildSidebar() {
  const container = document.getElementById('categories');
  const grouped = {};
  
  Object.entries(COMMANDS).forEach(([cmd, data]) => {
    if (!grouped[data.category]) grouped[data.category] = [];
    grouped[data.category].push(cmd);
  });

  Object.entries(grouped).forEach(([cat, cmds]) => {
    const group = document.createElement('div');
    group.className = 'category-group';
    
    const title = document.createElement('div');
    title.className = 'category-title open';
    title.innerHTML = `<span class="arrow">▶</span> ${CATEGORIES[cat] || '📌'} ${cat}`;
    title.onclick = () => {
      title.classList.toggle('open');
      items.classList.toggle('open');
    };

    const items = document.createElement('div');
    items.className = 'category-items open';
    
    cmds.forEach(cmd => {
      const item = document.createElement('div');
      item.className = 'cmd-item';
      item.textContent = cmd;
      item.onclick = () => executeCommand(cmd);
      items.appendChild(item);
    });

    group.appendChild(title);
    group.appendChild(items);
    container.appendChild(group);
  });
}

// ===== WELCOME =====
function showWelcome() {
  const output = document.getElementById('output');
  output.innerHTML = `
    <div class="welcome">
      <h2>Terminal de Estudio</h2>
      <p>EP3 — VidalCasino 2.0 sobre Amazon EKS</p>
      <p style="color: var(--text-muted); margin-top: 4px">Escribe un comando o selecciona del menú lateral</p>
      <div class="shortcuts">
        <div class="shortcut" onclick="executeCommand('kubectl get pods')">
          <div class="sc-title">kubectl get pods</div>
          <div class="sc-desc">Ver todos los pods</div>
        </div>
        <div class="shortcut" onclick="executeCommand('kubectl get hpa')">
          <div class="sc-title">kubectl get hpa</div>
          <div class="sc-desc">Ver autoescaladores</div>
        </div>
        <div class="shortcut" onclick="executeCommand('curl livez')">
          <div class="sc-title">Probar /livez</div>
          <div class="sc-desc">Sonda liveness</div>
        </div>
        <div class="shortcut" onclick="executeCommand('curl readyz')">
          <div class="sc-title">Probar /readyz</div>
          <div class="sc-desc">Sonda readiness</div>
        </div>
        <div class="shortcut" onclick="executeCommand('k6 run')">
          <div class="sc-title">k6 run</div>
          <div class="sc-desc">Prueba de carga</div>
        </div>
        <div class="shortcut" onclick="executeCommand('kubectl delete pod')">
          <div class="sc-title">Autorrecuperación</div>
          <div class="sc-desc">Borrar un pod</div>
        </div>
      </div>
    </div>`;
}

// ===== EXECUTE COMMAND =====
function executeCommand(cmd) {
  const data = COMMANDS[cmd];
  if (!data) {
    appendUnknown(cmd);
    return;
  }

  // Mark active
  document.querySelectorAll('.cmd-item').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.cmd-item').forEach(el => {
    if (el.textContent === cmd) el.classList.add('active');
  });

  // Add to history
  commandHistory.push(cmd);
  historyIndex = commandHistory.length;

  const output = document.getElementById('output');
  
  // Remove welcome
  const welcome = output.querySelector('.welcome');
  if (welcome) welcome.remove();

  const block = document.createElement('div');
  block.className = 'output-block';
  
  const exp = data.explanation;
  let conceptsHtml = '';
  if (exp.conceptos) {
    conceptsHtml = '<h3>Conceptos clave</h3><ul>' + 
      exp.conceptos.map(c => `<li>${c}</li>`).join('') + '</ul>';
  }

  block.innerHTML = `
    <div class="prompt-line">
      <span class="user">cloudshell-user</span>@<span class="path">casino-eks</span> <span class="dollar">$</span> <span class="cmd">${data.syntax}</span>
    </div>
    <div class="sim-output">
      <button class="copy-btn" onclick="copyText(this, '${cmd.replace(/'/g, "\\'")}')">Copiar</button>
      ${data.output}
    </div>
    <div class="explanation">
      <div class="explanation-header">
        <span class="icon">📖</span>
        <span class="title">${data.description}</span>
      </div>
      <div class="explanation-body">
        <h3>¿Qué hace?</h3>
        <p>${exp.que_hace}</p>
        
        <h3>¿Cuándo se usa?</h3>
        <p>${exp.cuando_usar}</p>
        
        ${conceptsHtml}
        
        <div class="tip-box">
          <div class="label">💡 Buenas prácticas</div>
          <p>${exp.buenas_practicas}</p>
        </div>
        
        <div class="tip-box warning">
          <div class="label">⚠️ Errores comunes</div>
          <p>${exp.errores_comunes}</p>
        </div>
      </div>
    </div>
  `;
  
  output.appendChild(block);
  output.scrollTop = output.scrollHeight;

  // Clear input
  document.getElementById('cmdInput').value = '';
  closeSidebarOnMobile();
}

function appendUnknown(cmd) {
  const output = document.getElementById('output');
  const welcome = output.querySelector('.welcome');
  if (welcome) welcome.remove();

  const block = document.createElement('div');
  block.className = 'output-block';
  block.innerHTML = `
    <div class="prompt-line">
      <span class="user">cloudshell-user</span>@<span class="path">casino-eks</span> <span class="dollar">$</span> <span class="cmd">${cmd}</span>
    </div>
    <div class="sim-output" style="border-color: var(--accent-yellow);">
      <span class="pending">Comando no encontrado.</span> Escribe 'help' o selecciona un comando del menú lateral.
      
Comandos disponibles:
${Object.keys(COMMANDS).map(c => `  <span class="highlight">${c}</span>`).join('\n')}
    </div>`;
  output.appendChild(block);
  output.scrollTop = output.scrollHeight;
  closeSidebarOnMobile();
}

// ===== INPUT =====
function setupInput() {
  const input = document.getElementById('cmdInput');
  
  input.addEventListener('keydown', (e) => {
    // Enter
    if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = input.value.trim();
      if (cmd === 'clear' || cmd === 'cls') {
        clearTerminal();
      } else if (cmd === 'help') {
        appendUnknown('help');
      } else if (cmd) {
        // Find closest match
        const exact = COMMANDS[cmd];
        if (exact) {
          executeCommand(cmd);
        } else {
          // Fuzzy match
          const match = Object.keys(COMMANDS).find(c => c.toLowerCase().includes(cmd.toLowerCase()));
          if (match) executeCommand(match);
          else appendUnknown(cmd);
        }
      }
      hideAutocomplete();
    }

    // Up/Down arrows for history
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        input.value = commandHistory[historyIndex];
      }
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        input.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        input.value = '';
      }
    }

    // Tab for autocomplete
    if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.value.trim().toLowerCase();
      if (val) {
        const match = Object.keys(COMMANDS).find(c => c.toLowerCase().startsWith(val));
        if (match) input.value = match;
      }
    }

    // Escape
    if (e.key === 'Escape') hideAutocomplete();
  });

  // Autocomplete on typing
  input.addEventListener('input', () => {
    const val = input.value.trim().toLowerCase();
    if (val.length < 2) { hideAutocomplete(); return; }
    
    const matches = Object.keys(COMMANDS).filter(c => c.toLowerCase().includes(val));
    if (matches.length > 0 && matches.length <= 8) {
      showAutocomplete(matches);
    } else {
      hideAutocomplete();
    }
  });

  // Focus input on click anywhere in terminal
  document.querySelector('.terminal-area').addEventListener('click', () => input.focus());
}

// ===== AUTOCOMPLETE =====
function showAutocomplete(matches) {
  const ac = document.getElementById('autocomplete');
  ac.innerHTML = matches.map(m => 
    `<div class="autocomplete-item" onclick="executeCommand('${m}')">${m}</div>`
  ).join('');
  ac.classList.add('show');
}

function hideAutocomplete() {
  document.getElementById('autocomplete').classList.remove('show');
}

// ===== SEARCH =====
function setupSearch() {
  const search = document.getElementById('searchInput');
  search.addEventListener('input', () => {
    const val = search.value.toLowerCase();
    document.querySelectorAll('.cmd-item').forEach(item => {
      const match = item.textContent.toLowerCase().includes(val);
      item.style.display = match ? '' : 'none';
    });
    // Show all category groups
    document.querySelectorAll('.category-items').forEach(g => g.classList.add('open'));
    document.querySelectorAll('.category-title').forEach(t => t.classList.add('open'));
  });
}

// ===== BUTTONS =====
function setupButtons() {
  document.getElementById('btnClear').onclick = clearTerminal;
  document.getElementById('btnAll').onclick = showAll;
}

function clearTerminal() {
  document.getElementById('output').innerHTML = '';
  showWelcome();
  document.getElementById('cmdInput').value = '';
}

function showAll() {
  const output = document.getElementById('output');
  const welcome = output.querySelector('.welcome');
  if (welcome) welcome.remove();
  Object.keys(COMMANDS).forEach(cmd => executeCommand(cmd));
}

// ===== COPY =====
function copyText(btn, cmd) {
  const data = COMMANDS[cmd];
  if (data) {
    navigator.clipboard.writeText(data.syntax).then(() => {
      showToast('Comando copiado');
    });
  }
}

function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

// ===== HAMBURGER =====
function setupHamburger() {
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('show');
    document.body.classList.add('sidebar-open');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    document.body.classList.remove('sidebar-open');
  }

  hamburger.addEventListener('click', () => {
    sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
  });

  // Distinguish tap vs scroll on overlay (iOS fires click after swipe)
  let touchMoved = false;
  overlay.addEventListener('touchstart', () => { touchMoved = false; }, { passive: true });
  overlay.addEventListener('touchmove', () => { touchMoved = true; }, { passive: true });
  overlay.addEventListener('click', () => {
    if (!touchMoved) closeSidebar();
  });
}

function closeSidebarOnMobile() {
  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('show');
    document.body.classList.remove('sidebar-open');
  }
}
