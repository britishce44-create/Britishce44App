import { DatabaseSchema, TableField } from "./types";

// Helper to sanitise string to camelCase/snake_case
export function toSnakeCase(str: string): string {
  return str
    .replace(/\s+/g, "_")
    .replace(/[^\w]/g, "")
    .toLowerCase();
}

/**
 * Splits standard HTML into header.php, footer.php, index.php, and main body
 */
export function processHtmlToPhp(html: string): {
  header: string;
  footer: string;
  index: string;
  actionPhp: string;
} {
  // Clean clean-up or fallback html
  let code = html.trim();
  if (!code) {
    return { header: "", footer: "", index: "", actionPhp: "" };
  }

  // Find header/body segment
  let headerContent = `<?php
/**
 * Britishce44 Platform - Global Header Template
 * Generated automatically for dynamic PHP runtime.
 */
session_start();
require_once 'config.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($pageTitle) ? $pageTitle . " | Britishce44" : "Britishce44 Online Digital Platform"; ?></title>
    <!-- Tailwind or External Stylesheet -->
    <link rel="stylesheet" href="assets/css/style.css">
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-50 text-gray-800 flex flex-col min-h-screen">
    <header class="bg-slate-900 text-white shadow-md">
        <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <a href="index.php" class="text-xl font-bold tracking-tight text-blue-400">Britishce44 Digital Portal</a>
            <nav class="flex gap-6 text-sm font-medium">
                <a href="index.php" class="hover:text-amber-400 transition-colors">Home</a>
                <a href="services.php" class="hover:text-amber-400 transition-colors">Services</a>
                <a href="portal.php" class="hover:text-amber-400 transition-colors">Dashboard</a>
                <a href="contact.php" class="hover:text-amber-400 transition-colors">Contact</a>
            </nav>
        </div>
    </header>
    <main class="flex-grow max-w-7xl w-full mx-auto px-4 py-8">`;

  let footerContent = `    </main>
    <footer class="bg-slate-900 text-slate-400 border-t border-slate-800 py-8">
        <div class="max-w-7xl mx-auto px-4 text-center">
            <p class="text-sm">&copy; <?php echo date('Y'); ?> Britishce44 Online Digital Platform. All Rights Reserved.</p>
            <p class="text-xs text-slate-600 mt-2">Dynamic PHP Porting Environment • Host Directory: C:\\Users\\briti\\Desktop\\Ready platform\\...</p>
        </div>
    </footer>
    <script src="assets/js/main.js"></script>
</body>
</html>`;

  // Extract navigation or header tag if possible
  const headerMatch = code.match(/<header[^>]*>([\s\S]*?)<\/header>/i);
  if (headerMatch && headerMatch[1]) {
    // Attempt custom navigation extraction
    headerContent = `<?php
/**
 * Britishce44 Platform - Transpiled Header Template
 */
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
require_once 'config.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($pageTitle) ? $pageTitle : "Britishce44 Platform"; ?></title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
    <header>
${headerMatch[1].trim().split('\n').map(line => '        ' + line).join('\n')}
    </header>
    <main>`;
  }

  // Extract footer tag if possible
  const footerMatch = code.match(/<footer[^>]*>([\s\S]*?)<\/footer>/i);
  if (footerMatch && footerMatch[1]) {
    footerContent = `    </main>
    <footer>
${footerMatch[1].trim().split('\n').map(line => '        ' + line).join('\n')}
    </footer>
</body>
</html>`;
  }

  // Prepare dynamic HTML body
  let mainBody = `<!-- Main dynamically inserted template content -->
<div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <h2 class="text-2xl font-bold mb-4">Welcome to Your Converted Workspace</h2>
    <p class="text-gray-600 mb-6">This section was extracted from your static file and prepared for server-side execution.</p>
</div>`;

  // Look for custom main or container content to copy
  const mainMatch = code.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const containerMatch = code.match(/<div class="container[^"]*">([\s\S]*?)<\/div>/i);
  if (mainMatch && mainMatch[1]) {
    mainBody = mainMatch[1].trim();
  } else if (containerMatch && containerMatch[1]) {
    mainBody = containerMatch[1].trim();
  } else {
    // Fallback to anything between body tags
    const bodyMatch = code.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch && bodyMatch[1]) {
      let bodyCore = bodyMatch[1].trim();
      // Remove header and footer matches from inner body to avoid double rendering
      if (headerMatch) bodyCore = bodyCore.replace(headerMatch[0], "");
      if (footerMatch) bodyCore = bodyCore.replace(footerMatch[0], "");
      mainBody = bodyCore.trim();
    }
  }

  // Convert HTML HTML links (e.g., .html -> .php) inside mainBody
  mainBody = mainBody.replace(/\.html/g, ".php");

  // Create final dynamic index.php structure
  const indexContent = `<?php
/**
 * Britishce44 Digital Platform - Landing Entry Point
 * Host Path: C:\\Users\\briti\\Desktop\\Ready platform\\Britishce44-Online-Degital-Platform\\...
 */
$pageTitle = "Home | Britishce44 Platform";
include 'header.php';
?>

${mainBody.split('\n').map(line => line).join('\n')}

<?php
include 'footer.php';
?>`;

  // Auto-generate secure form handler PHP if action fields exist in html or tags are detected
  let formHandler = `<?php
/**
 * Britishce44 - Secure Form Submission Action Route
 * Implements CSRF tracking, data sanitisation, and database storage binding.
 */
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Verify CSRF Token to block cross-site scripting
    if (!isset($_POST['csrf_token']) || $_POST['csrf_token'] !== $_SESSION['csrf_token']) {
        echo json_encode(["status" => "error", "message" => "Invalid CSRF security token check failed."]);
        exit;
    }

    // Capture & Sanitise dynamic request attributes\n`;

  // Parse fields from form inside HTML
  const fieldNames: string[] = [];
  const formRegex = /<input[^>]+name="([^"]+)"|<textarea[^>]+name="([^"]+)"|<select[^>]+name="([^"]+)"/g;
  let match;
  while ((match = formRegex.exec(code)) !== null) {
    const fName = match[1] || match[2] || match[3];
    if (fName && !fieldNames.includes(fName)) {
      fieldNames.push(fName);
    }
  }

  if (fieldNames.length > 0) {
    fieldNames.forEach(field => {
      formHandler += `    $${toSnakeCase(field)} = filter_input(INPUT_POST, '${field}', FILTER_SANITIZE_SPECIAL_CHARS);\n`;
    });

    formHandler += `\n    // Secure validations checks
    if (`;
    formHandler += fieldNames.map(f => `empty($${toSnakeCase(f)})`).join(" || ");
    formHandler += `) {
        echo json_encode(["status" => "error", "message" => "Please complete all required fields."]);
        exit;
    }\n`;

    formHandler += `
    try {
        // Secure prepared transaction executing
        $stmt = $pdo->prepare("INSERT INTO submissions (${fieldNames.map(f => toSnakeCase(f)).join(", ")}, submitted_at) VALUES (${fieldNames.map(f => ":" + toSnakeCase(f)).join(", ")}, NOW())");
        
        $result = $stmt->execute([
`;
    fieldNames.forEach(field => {
      formHandler += `            ':${toSnakeCase(field)}' => $${toSnakeCase(field)},\n`;
    });
    formHandler += `        ]);

        if ($result) {
            echo json_encode(["status" => "success", "message" => "Submission securely recorded in Britishce44 database!"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Database insertion failed."]);
        }
    } catch (PDOException $e) {
        // Safe logging - never output raw raw exceptions to users
        error_log("Submission error: " . $e->getMessage());
        echo json_encode(["status" => "error", "message" => "Internal processing error."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid request method."]);
}`;
  } else {
    // Generic fallback handler
    formHandler += `    // Sample sanitization input
    $name = filter_input(INPUT_POST, 'name', FILTER_SANITIZE_SPECIAL_CHARS);
    $email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);
    $message = filter_input(INPUT_POST, 'message', FILTER_SANITIZE_SPECIAL_CHARS);

    if (!$email) {
        echo json_encode(["status" => "error", "message" => "Invalid email structure."]);
        exit;
    }

    try {
        $stmt = $pdo->prepare("INSERT INTO messages (name, email, message, created_at) VALUES (:name, :email, :message, NOW())");
        $stmt->execute([
            ':name' => $name,
            ':email' => $email,
            ':message' => $message
        ]);
        echo json_encode(["status" => "success", "message" => "Thank you! Form received securely."]);
    } catch (PDOException $e) {
        echo json_encode(["status" => "error", "message" => "Failed to store record: " . $e->getMessage()]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Access denied"]);
}`;
  }

  return {
    header: headerContent,
    footer: footerContent,
    index: indexContent,
    actionPhp: formHandler
  };
}

/**
 * Automates PDO and Database creation
 */
export function generateDatabaseFiles(schema: DatabaseSchema): {
  sql: string;
  configPhp: string;
  apiPhp: string;
} {
  // SQL Creation
  let sql = `-- Britishce44 Digital Platform Schema Integration\n`;
  sql += `-- Target Local Path: C:\\Users\\briti\\Desktop\\Ready platform\\...\n`;
  sql += `CREATE DATABASE IF NOT EXISTS britishce44_db;\n`;
  sql += `USE britishce44_db;\n\n`;
  sql += `CREATE TABLE IF NOT EXISTS \`${schema.tableName}\` (\n`;

  const fieldsSql = schema.fields.map(field => {
    let line = `  \`${field.name}\` ${field.type}`;

    if (field.type === "VARCHAR" || field.type === "INT") {
      if (field.lengthOrValues) {
        line += `(${field.lengthOrValues})`;
      }
    }

    if (!field.isNullable) {
      line += " NOT NULL";
    }

    if (field.isAutoIncrement) {
      line += " AUTO_INCREMENT";
    } else if (field.type === "TIMESTAMP" && field.lengthOrValues === "CURRENT_TIMESTAMP") {
      line += " DEFAULT CURRENT_TIMESTAMP";
    }

    return line;
  });

  // Primary key check
  const pkFields = schema.fields.filter(f => f.isPrimaryKey).map(f => `\`${f.name}\``);
  if (pkFields.length > 0) {
    fieldsSql.push(`  PRIMARY KEY (${pkFields.join(", ")})`);
  }

  sql += fieldsSql.join(",\n");
  sql += `\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n`;

  // PHP Security PDO Configuration config.php
  const configPhp = `<?php
/**
 * Britishce44 - Dynamic Database Setup & Security Layer
 * Pre-configured for standard PDO connectors, security sanitization, and session bounds.
 */

// Production values - Replace with user environment variables or local Apache secrets
define('DB_HOST', 'localhost');
define('DB_NAME', 'britishce44_db');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');

// Establish security headers
header("X-Frame-Options: SAMEORIGIN");
header("X-XSS-Protection: 1; mode=block");
header("X-Content-Type-Options: nosniff");
header("Referrer-Policy: strict-origin-when-cross-origin");

try {
    $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];
    $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
} catch (PDOException $e) {
    // Guard details in errors to block hacking vectors
    error_log("Database connection failure: " . $e->getMessage());
    die("A secure systems connection failure has occurred. Please confirm local database configurations in XAMPP or contact administrators.");
}

// Global CSRF Token Security setup
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
`;

  // PHP Dynamic REST-ful API Router file `api.php`
  const primaryField = schema.fields.find(f => f.isPrimaryKey)?.name || "id";
  const apiPhp = `<?php
/**
 * Britishce44 Secure API Controller for table: ${schema.tableName}
 * Dynamic REST backend routing and CORS security bounds list.
 */
require_once 'config.php';

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

$method = $_SERVER['REQUEST_METHOD'];
$request_parts = explode('/', trim($_SERVER['PATH_INFO'] ?? '', '/'));
$id = isset($_GET['id']) ? intval($_GET['id']) : null;

switch ($method) {
    case 'GET':
        if ($id) {
            // Retrieve single entry by primary key safely with prepared query
            $stmt = $pdo->prepare("SELECT * FROM \`${schema.tableName}\` WHERE \`${primaryField}\` = :id LIMIT 1");
            $stmt->execute(['id' => $id]);
            $item = $stmt->fetch();
            if ($item) {
                echo json_encode(["status" => "success", "data" => $item]);
            } else {
                http_response_code(404);
                echo json_encode(["status" => "error", "message" => "Entry not found in record."]);
            }
        } else {
            // Retrieve list
            $limit = isset($_GET['limit']) ? intval($_GET['limit']) : 50;
            $stmt = $pdo->prepare("SELECT * FROM \`${schema.tableName}\` ORDER BY \`${primaryField}\` DESC LIMIT :limit");
            $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
            $stmt->execute();
            $items = $stmt->fetchAll();
            echo json_encode(["status" => "success", "count" => count($items), "data" => $items]);
        }
        break;

    case 'POST':
        // Handle insertion
        $input = json_decode(file_get_contents("php://input"), true);
        if (!$input) {
            $input = $_POST;
        }

        // Auto extraction of form tags
        if (empty($input)) {
            http_response_code(400);
            echo json_encode(["status" => "error", "message" => "No parameters supplied."]);
            break;
        }

        // Check for primary auto-increment vs manually specified
        $insertFields = [];
        $insertPlaceholders = [];
        $executeParams = [];

        foreach ($input as $key => $val) {
            // Confirm field matches real database schema
            $matchedField = null;
            foreach ([${schema.fields.map(f => `'${f.name}'`).join(", ")}] as $tblField) {
                if ($tblField === $key) {
                    $matchedField = $tblField;
                    break;
                }
            }

            if ($matchedField && $matchedField !== '${primaryField}') {
                $insertFields[] = "\`$matchedField\`";
                $insertPlaceholders[] = ":$matchedField";
                $executeParams[$matchedField] = htmlspecialchars($val);
            }
        }

        if (empty($insertFields)) {
            http_response_code(400);
            echo json_encode(["status" => "error", "message" => "No valid fields presented."]);
            break;
        }

        try {
            $sql = "INSERT INTO \`${schema.tableName}\` (" . implode(', ', $insertFields) . ") VALUES (" . implode(', ', $insertPlaceholders) . ")";
            $stmt = $pdo->prepare($sql);
            $done = $stmt->execute($executeParams);
            
            if ($done) {
                echo json_encode([
                    "status" => "success",
                    "message" => "Record registered securely.",
                    "inserted_id" => $pdo->lastInsertId()
                ]);
            } else {
                echo json_encode(["status" => "error", "message" => "Error writing to relational model."]);
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["status" => "error", "message" => "Database exception: " . $e->getMessage()]);
        }
        break;

    case 'OPTIONS':
        // Preflight CORS request
        http_response_code(200);
        break;

    default:
        http_response_code(405);
        echo json_encode(["status" => "error", "message" => "Action method not allowed."]);
        break;
}
`;

  return { sql, configPhp, apiPhp };
}
