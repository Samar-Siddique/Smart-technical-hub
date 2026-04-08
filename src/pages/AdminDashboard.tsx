import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    LogOut,
    Loader2,
    Search,
    LayoutDashboard,
    Users,
    CreditCard,
    ChevronsUpDown,
    ArrowUpDown,
    Filter,
    Columns
} from "lucide-react";
import config from "@/config";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarInset,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { PaginationControls } from "@/components/ui/pagination-controls";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";



// --- Types ---

interface Transaction {
    paymentId: string;
    amount: number;
    date: string;
}

interface EnrolledCourse {
    courseTitle: string;
    totalPrice: number;
    amountPaid: number;
    status: 'fully_paid' | 'partial_paid';
    transactions: Transaction[];
}

interface User {
    _id: string;
    name: string;
    email: string;
    phone: string;
    enrolledCourses: EnrolledCourse[];
    createdAt: string;
}

// --- Helper Functions ---

const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "N/A";
    try {
        const date = new Date(dateString);
        return isNaN(date.getTime()) ? "N/A" : date.toLocaleDateString();
    } catch (e) {
        return "N/A";
    }
};

const formatCurrency = (amount: number | undefined) => {
    return `AED ${(amount || 0).toLocaleString()}`;
};

// --- Main Component ---

const AdminDashboard = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeTab, setActiveTab] = useState<'students' | 'payments'>('students');
    const navigate = useNavigate();

    // --- Table State ---
    const [currentPage, setCurrentPage] = useState(1);
    const [currentPaymentPage, setCurrentPaymentPage] = useState(1);
    const ITEMS_PER_PAGE = 8;
    const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
    const [statusFilter, setStatusFilter] = useState<'all' | 'fully_paid' | 'partial_paid'>('all');
    const [visibleColumns, setVisibleColumns] = useState({
        student: true,
        course: true,
        joined: true,
        status: true,
        progress: true,
        total: true,
        paid: true,
        balance: true,
    });

    // Authentication & Data Fetching
    useEffect(() => {
        const isAuthenticated = localStorage.getItem("isAdminAuthenticated");
        if (!isAuthenticated) {
            navigate("/admin/login");
            return;
        }
        fetchUsers();
    }, [navigate]);

    const fetchUsers = async () => {
        try {
            const response = await fetch(`${config.apiBaseUrl}/users`);
            if (!response.ok) throw new Error("Network response was not ok");
            const data = await response.json();

            if (Array.isArray(data)) {
                setUsers(data);
            } else {
                setUsers([]);
            }
        } catch (error) {
            console.error("Failed to fetch users:", error);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("isAdminAuthenticated");
        navigate("/admin/login");
    };

    // --- Processing Data ---

    // 1. Flatten Data for Table
    const studentRows = users.flatMap(user =>
        (user.enrolledCourses || []).map((course, idx) => {
            let totalPrice = course.totalPrice || 0;
            const amountPaid = course.amountPaid || 0;

            // Fix for old data: If totalPrice is missing but user paid something, 
            // assume `totalPrice` equals `amountPaid` to avoid 0% progress.
            if (totalPrice === 0 && amountPaid > 0) {
                totalPrice = amountPaid;
            }

            const remaining = Math.max(0, totalPrice - amountPaid);

            // Visual Override: If balance is 0 and paid > 0, treat as fully paid distinct from DB status
            const isFullyPaid = remaining === 0 && amountPaid > 0;
            const displayStatus = isFullyPaid ? 'fully_paid' : (course.status || 'partial_paid');

            // Progress Logic
            let progress = 0;
            if (displayStatus === 'fully_paid') {
                progress = 100;
            } else if (totalPrice > 0) {
                progress = (amountPaid / totalPrice) * 100;
            }

            return {
                id: `${user._id}-${idx}`,
                name: user.name,
                email: user.email,
                courseTitle: course.courseTitle || "Untitled",
                joinedAt: user.createdAt,
                status: displayStatus,
                progress: Math.min(progress, 100),
                totalPrice,
                amountPaid,
                remaining
            };
        })
    );

    // 2. Filter Data
    const filteredRows = studentRows.filter(row => {
        const matchesSearch =
            (row.name?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
            (row.email?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
            (row.courseTitle?.toLowerCase() || "").includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'all' || row.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // 3. Sort Data
    const sortedRows = [...filteredRows].sort((a, b) => {
        if (!sortConfig) return 0;

        const { key, direction } = sortConfig;

        // Use type assertion for dynamic key access
        const aValue = a[key as keyof typeof a];
        const bValue = b[key as keyof typeof b];

        // Handle Date sorting specifically if needed, otherwise string/number comparison works
        if (key === 'joinedAt') {
            const dateA = new Date(aValue as string).getTime();
            const dateB = new Date(bValue as string).getTime();
            if (dateA < dateB) return direction === 'asc' ? -1 : 1;
            if (dateA > dateB) return direction === 'asc' ? 1 : -1;
            return 0;
        }

        if (aValue < bValue) return direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return direction === 'asc' ? 1 : -1;
        return 0;
    });

    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    // Pagination Logic
    useEffect(() => {
        setCurrentPage(1);
        setCurrentPaymentPage(1);
    }, [searchTerm, statusFilter, sortConfig]);

    const totalPages = Math.ceil(sortedRows.length / ITEMS_PER_PAGE);
    const paginatedRows = sortedRows.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    // Derived Data for Payments View
    // NOTE: Payment History shows TRANSACTIONS (one row per payment)
    // Students Table shows ENROLLMENTS (one row per course enrollment)
    // A single enrollment can have MULTIPLE transactions (installment payments)
    // Therefore, Payment History count >= Students count is EXPECTED behavior
    const allTransactions = users.flatMap(user =>
        (user.enrolledCourses || []).flatMap(course => {
            const txns = course.transactions && course.transactions.length > 0 ? course.transactions : [];

            // Fallback: If course has payment but no transaction records (Legacy Data Fix)
            // This ensures old data without proper transaction tracking still appears
            if (txns.length === 0 && (course.amountPaid || 0) > 0) {
                return [{
                    paymentId: `LEGACY-${user._id}-${course.courseTitle}`,
                    amount: course.amountPaid,
                    date: user.createdAt || new Date().toISOString(),
                    studentName: user.name,
                    courseTitle: course.courseTitle,
                    email: user.email
                }];
            }

            // Map all transactions for this course
            return txns.map(txn => ({
                ...txn,
                studentName: user.name,
                courseTitle: course.courseTitle,
                email: user.email
            }));
        })
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    // Filter Payments
    const filteredTransactions = allTransactions.filter(txn =>
        (txn.paymentId?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (txn.studentName?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (txn.email?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (txn.courseTitle?.toLowerCase() || "").includes(searchTerm.toLowerCase())
    );

    const totalPaymentPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);
    const paginatedTransactions = filteredTransactions.slice((currentPaymentPage - 1) * ITEMS_PER_PAGE, currentPaymentPage * ITEMS_PER_PAGE);


    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-muted-foreground animate-pulse">Loading dashboard data...</p>
            </div>
        );
    }

    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full bg-background">
                {/* --- Sidebar --- */}
                <Sidebar collapsible="icon">
                    <SidebarHeader>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                                    <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                        <LayoutDashboard className="size-4" />
                                    </div>
                                    <div className="grid flex-1 text-left text-sm leading-tight">
                                        <span className="truncate font-semibold">Admin Panel</span>
                                        <span className="truncate text-xs">Smart Technical Hub</span>
                                    </div>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarHeader>
                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupLabel>Management</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            isActive={activeTab === 'students'}
                                            onClick={() => setActiveTab('students')}
                                            tooltip="Students"
                                        >
                                            <Users />
                                            <span>Students</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            isActive={activeTab === 'payments'}
                                            onClick={() => setActiveTab('payments')}
                                            tooltip="Payments"
                                        >
                                            <CreditCard />
                                            <span>Payments History</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>
                    <SidebarFooter>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <SidebarMenuButton
                                            size="lg"
                                            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                                        >
                                            <Avatar className="h-8 w-8 rounded-lg">
                                                <AvatarImage src="" alt="Admin" />
                                                <AvatarFallback className="rounded-lg">AD</AvatarFallback>
                                            </Avatar>
                                            <div className="grid flex-1 text-left text-sm leading-tight">
                                                <span className="truncate font-semibold">Administrator</span>
                                                <span className="truncate text-xs">admin@glowskill.com</span>
                                            </div>
                                            <ChevronsUpDown className="ml-auto size-4" />
                                        </SidebarMenuButton>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                                        side="bottom"
                                        align="end"
                                        sideOffset={4}
                                    >
                                        <DropdownMenuLabel className="p-0 font-normal">
                                            <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                                                <Avatar className="h-8 w-8 rounded-lg">
                                                    <AvatarFallback className="rounded-lg">AD</AvatarFallback>
                                                </Avatar>
                                                <div className="grid flex-1 text-left text-sm leading-tight">
                                                    <span className="truncate font-semibold">Administrator</span>
                                                    <span className="truncate text-xs">admin@glowskill.com</span>
                                                </div>
                                            </div>
                                        </DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={handleLogout}>
                                            <LogOut className="mr-2 h-4 w-4" />
                                            Log out
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarFooter>
                </Sidebar>

                {/* --- Main Content --- */}
                <SidebarInset>
                    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background px-4 gap-4">
                        <div className="flex items-center gap-2">
                            <SidebarTrigger className="-ml-1" />
                            <Separator orientation="vertical" className="mr-2 h-4" />
                            <h1 className="text-lg font-semibold capitalize">{activeTab}</h1>
                        </div>

                        <div className="flex items-center gap-2 w-full max-w-2xl justify-end">
                            {/* Search */}
                            <div className="relative w-full max-w-xs md:max-w-sm">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="search"
                                    placeholder={activeTab === 'students' ? "Search students..." : "Search payments..."}
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full rounded-md border border-input bg-background pl-8 pr-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                />
                            </div>

                            {/* Filters (Only for Students Tab) */}
                            {activeTab === 'students' && (
                                <>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline" size="sm" className="h-9 gap-1">
                                                <Filter className="h-3.5 w-3.5" />
                                                <span className="hidden sm:inline-block">Status</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuCheckboxItem
                                                checked={statusFilter === 'all'}
                                                onCheckedChange={() => setStatusFilter('all')}
                                            >
                                                All Statuses
                                            </DropdownMenuCheckboxItem>
                                            <DropdownMenuCheckboxItem
                                                checked={statusFilter === 'fully_paid'}
                                                onCheckedChange={() => setStatusFilter('fully_paid')}
                                            >
                                                Fully Paid
                                            </DropdownMenuCheckboxItem>
                                            <DropdownMenuCheckboxItem
                                                checked={statusFilter === 'partial_paid'}
                                                onCheckedChange={() => setStatusFilter('partial_paid')}
                                            >
                                                Partially Paid
                                            </DropdownMenuCheckboxItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>

                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline" size="sm" className="h-9 gap-1">
                                                <Columns className="h-3.5 w-3.5" />
                                                <span className="hidden sm:inline-block">Columns</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Toggle Columns</DropdownMenuLabel>
                                            <DropdownMenuSeparator />
                                            {Object.keys(visibleColumns).map((key) => (
                                                <DropdownMenuCheckboxItem
                                                    key={key}
                                                    checked={visibleColumns[key as keyof typeof visibleColumns]}
                                                    onCheckedChange={(checked) =>
                                                        setVisibleColumns(prev => ({ ...prev, [key]: checked }))
                                                    }
                                                    className="capitalize"
                                                >
                                                    {key}
                                                </DropdownMenuCheckboxItem>
                                            ))}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </>
                            )}
                        </div>
                    </header>

                    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
                        {/* Students Tab */}
                        {activeTab === 'students' && (<>
                            <div className="rounded-md border bg-card">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            {visibleColumns.student && (
                                                <TableHead>
                                                    <Button variant="ghost" onClick={() => handleSort('name')} className="-ml-3 h-8">
                                                        Student
                                                        <ArrowUpDown className="ml-2 h-3 w-3" />
                                                    </Button>
                                                </TableHead>
                                            )}
                                            {visibleColumns.course && (
                                                <TableHead>
                                                    <Button variant="ghost" onClick={() => handleSort('courseTitle')} className="-ml-3 h-8">
                                                        Course
                                                        <ArrowUpDown className="ml-2 h-3 w-3" />
                                                    </Button>
                                                </TableHead>
                                            )}
                                            {visibleColumns.joined && (
                                                <TableHead>
                                                    <Button variant="ghost" onClick={() => handleSort('joinedAt')} className="-ml-3 h-8">
                                                        Joined
                                                        <ArrowUpDown className="ml-2 h-3 w-3" />
                                                    </Button>
                                                </TableHead>
                                            )}
                                            {visibleColumns.status && <TableHead>Status</TableHead>}
                                            {visibleColumns.progress && <TableHead>Progress</TableHead>}
                                            {visibleColumns.total && <TableHead className="text-right">Total</TableHead>}
                                            {visibleColumns.paid && <TableHead className="text-right">Paid</TableHead>}
                                            {visibleColumns.balance && <TableHead className="text-right">Remaining Balance</TableHead>}
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {sortedRows.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={8} className="text-center py-10 text-muted-foreground">
                                                    No students found matching your filters.
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            paginatedRows.map((row) => (
                                                <TableRow key={row.id}>
                                                    {visibleColumns.student && (
                                                        <TableCell className="font-medium">
                                                            <div className="flex flex-col">
                                                                <span>{row.name}</span>
                                                                <span className="text-xs text-muted-foreground">{row.email}</span>
                                                            </div>
                                                        </TableCell>
                                                    )}
                                                    {visibleColumns.course && <TableCell>{row.courseTitle}</TableCell>}
                                                    {visibleColumns.joined && <TableCell>{formatDate(row.joinedAt)}</TableCell>}
                                                    {visibleColumns.status && (
                                                        <TableCell>
                                                            <Badge variant={row.status === 'fully_paid' ? 'default' : 'secondary'} className={row.status === 'fully_paid' ? 'bg-green-500 hover:bg-green-600' : 'bg-amber-500 hover:bg-amber-600'}>
                                                                {row.status === 'fully_paid' ? 'Paid' : 'Partial'}
                                                            </Badge>
                                                        </TableCell>
                                                    )}
                                                    {visibleColumns.progress && (
                                                        <TableCell>
                                                            <div className="w-[80px] h-2 bg-secondary rounded-full overflow-hidden" title={`${Math.round(row.progress)}%`}>
                                                                <div
                                                                    className={`h-full ${row.status === 'fully_paid' || row.progress >= 100 ? 'bg-green-500' : 'bg-primary'}`}
                                                                    style={{ width: `${row.progress}%` }}
                                                                />
                                                            </div>
                                                            <span className="text-xs text-muted-foreground mt-1">{Math.round(row.progress)}%</span>
                                                        </TableCell>
                                                    )}
                                                    {visibleColumns.total && <TableCell className="text-right">{formatCurrency(row.totalPrice)}</TableCell>}
                                                    {visibleColumns.paid && <TableCell className="text-right text-green-500">{formatCurrency(row.amountPaid)}</TableCell>}
                                                    {visibleColumns.balance && (
                                                        <TableCell className={`text-right ${row.remaining > 0 ? 'text-amber-500' : 'text-muted-foreground'}`}>
                                                            {formatCurrency(row.remaining)}
                                                        </TableCell>
                                                    )}
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                            <PaginationControls
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                                totalItems={sortedRows.length}
                                itemsPerPage={ITEMS_PER_PAGE}
                            />
                        </>
                        )}

                        {/* Payments Tab */}
                        {activeTab === 'payments' && (<>
                            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg">
                                <p className="text-sm text-blue-800 dark:text-blue-200">
                                    <strong>Note:</strong> This shows individual payment transactions. Students who paid in installments will have multiple entries here, while appearing once in the Students tab.
                                </p>
                            </div>
                            <div className="rounded-md border bg-card">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Transaction ID</TableHead>
                                            <TableHead>Date</TableHead>
                                            <TableHead>Student</TableHead>
                                            <TableHead>Course</TableHead>
                                            <TableHead className="text-right">Amount</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {paginatedTransactions.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                                                    No transactions found matching your search.
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            paginatedTransactions.map((txn, idx) => (
                                                <TableRow key={`txn-${idx}`}>
                                                    <TableCell className="font-mono text-xs text-muted-foreground">
                                                        {txn.paymentId ? txn.paymentId.slice(-8).toUpperCase() : 'N/A'}
                                                    </TableCell>
                                                    <TableCell>{formatDate(txn.date)}</TableCell>
                                                    <TableCell>
                                                        <div className="flex flex-col">
                                                            <span>{txn.studentName}</span>
                                                            <span className="text-xs text-muted-foreground">{txn.email}</span>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>{txn.courseTitle}</TableCell>
                                                    <TableCell className="text-right font-medium">
                                                        {formatCurrency(txn.amount)}
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                            <PaginationControls
                                currentPage={currentPaymentPage}
                                totalPages={totalPaymentPages}
                                onPageChange={setCurrentPaymentPage}
                                totalItems={filteredTransactions.length}
                                itemsPerPage={ITEMS_PER_PAGE}
                            />
                        </>
                        )}
                    </div>
                </SidebarInset>
            </div>
        </SidebarProvider>
    );
};

export default AdminDashboard;
